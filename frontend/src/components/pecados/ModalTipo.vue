<template>
  <q-dialog
    v-model="aberto"
    :persistent="salvando"
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card
      :class="['pv-dialogo', `pv-dialogo--${tipoJornada}`]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pv-titulo-tipo"
    >
      <q-form ref="formRef" class="pv-dialogo__form" @submit.prevent="enviar">
        <div class="pv-dialogo__cabecalho">
          <span class="pv-dialogo__icone" aria-hidden="true">
            <q-icon :name="iconePrevia" size="25px" />
          </span>

          <div class="pv-dialogo__titulo-grupo">
            <h2 id="pv-titulo-tipo" class="pv-dialogo__titulo">
              {{ titulo }}
            </h2>
            <p class="pv-dialogo__subtitulo">{{ subtitulo }}</p>
          </div>

          <q-btn
            flat
            round
            dense
            icon="close"
            class="pv-dialogo__fechar"
            aria-label="Fechar formulário"
            :disable="salvando"
            @click="fechar"
          />
        </div>

        <div class="pv-dialogo__corpo">
          <div class="pv-formulario">
            <q-input
              ref="campoNome"
              v-model="formulario.nome"
              outlined
              autofocus
              label="Nome"
              :placeholder="placeholderNome"
              maxlength="60"
              counter
              :rules="regrasNome"
            />

            <q-input
              v-model="formulario.descricao"
              type="textarea"
              outlined
              autogrow
              label="Descrição (opcional)"
              placeholder="Uma frase curta para ajudar a reconhecer este tipo no dia a dia."
              maxlength="180"
              counter
            />
          </div>
        </div>

        <div class="pv-dialogo__rodape">
          <q-btn
            type="button"
            flat
            no-caps
            label="Cancelar"
            class="pv-btn-secundario"
            :disable="salvando"
            @click="fechar"
          />

          <q-btn
            type="submit"
            unelevated
            no-caps
            class="pv-btn-acao"
            :loading="salvando"
            :label="rotuloSalvar"
            :disable="salvando"
          />
        </div>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'

import type {
  DadosTipoJornada,
  TipoJornada,
  TipoPecadoVirtude
} from '../../interface/pecadoVirtudeInterface'
import { iconeDoTipo } from '../../utils/apresentacaoJornada'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    tipoJornada: TipoJornada
    tipoEmEdicao?: TipoPecadoVirtude | null
    salvando?: boolean
  }>(),
  {
    tipoEmEdicao: null,
    salvando: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [valor: boolean]
  salvar: [dados: DadosTipoJornada]
}>()

const formRef = ref<{
  validate: () => Promise<boolean>
  resetValidation: () => void
} | null>(null)
const campoNome = ref<{ focus: () => void } | null>(null)

const formulario = reactive({
  nome: '',
  descricao: ''
})

const aberto = computed({
  get: () => props.modelValue,
  set: valor => emit('update:modelValue', valor)
})

const editando = computed(() => !!props.tipoEmEdicao)

const titulo = computed(() => {
  if (editando.value) {
    return props.tipoJornada === 'pecado' ? 'Editar pecado' : 'Editar virtude'
  }

  return props.tipoJornada === 'pecado' ? 'Novo pecado' : 'Nova virtude'
})

const subtitulo = computed(() => {
  if (editando.value) {
    return 'Ajuste o nome ou a descrição. Os registros já feitos serão mantidos.'
  }

  return props.tipoJornada === 'pecado'
    ? 'Dê um nome ao que você quer observar com mais honestidade.'
    : 'Dê um nome à prática que você quer cultivar com intenção.'
})

const placeholderNome = computed(() =>
  props.tipoJornada === 'pecado'
    ? 'Ex.: Vaidade, Apego ao celular...'
    : 'Ex.: Gratidão, Coragem, Escuta...'
)

const rotuloSalvar = computed(() => {
  if (editando.value) return 'Salvar alterações'
  return props.tipoJornada === 'pecado' ? 'Criar pecado' : 'Criar virtude'
})

const iconePrevia = computed(() => {
  const nome = formulario.nome.trim()

  if (nome) return iconeDoTipo(nome, props.tipoJornada)

  return props.tipoJornada === 'pecado' ? 'psychology' : 'spa'
})

const regrasNome = [
  (valor: string | null) => !!valor?.trim() || 'Dê um nome a este tipo.',
  (valor: string | null) =>
    (valor?.trim().length ?? 0) >= 2 || 'Use pelo menos 2 caracteres.',
  (valor: string | null) =>
    (valor?.trim().length ?? 0) <= 60 || 'Use no máximo 60 caracteres.'
]

watch(
  () => props.modelValue,
  abertoAgora => {
    if (!abertoAgora) return

    formulario.nome = props.tipoEmEdicao?.nome ?? ''
    formulario.descricao = props.tipoEmEdicao?.descricao ?? ''

    nextTick(() => {
      formRef.value?.resetValidation()
      campoNome.value?.focus()
    })
  }
)

function fechar() {
  if (props.salvando) return
  emit('update:modelValue', false)
}

async function enviar() {
  if (props.salvando || !formRef.value) return

  const valido = await formRef.value.validate()

  if (!valido) return

  emit('salvar', {
    nome: (formulario.nome ?? '').trim(),
    descricao: (formulario.descricao ?? '').trim()
  })
}
</script>
