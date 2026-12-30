<template>
  <q-dialog
    v-model="aberto"
    :persistent="salvando"
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card
      :class="['pv-dialogo', `pv-dialogo--${formulario.tipo}`]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pv-titulo-registro"
    >
      <q-form ref="formRef" class="pv-dialogo__form" @submit.prevent="enviar">
        <div class="pv-dialogo__cabecalho">
          <span class="pv-dialogo__icone" aria-hidden="true">
            <q-icon :name="iconeCabecalho" size="25px" />
          </span>

          <div class="pv-dialogo__titulo-grupo">
            <h2 id="pv-titulo-registro" class="pv-dialogo__titulo">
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
            <div v-if="!editando" class="pv-campo">
              <span id="pv-rotulo-tipo-registro" class="pv-campo__rotulo">
                O que você quer registrar?
              </span>

              <div
                class="pv-seletor pv-seletor--modal"
                role="group"
                aria-labelledby="pv-rotulo-tipo-registro"
              >
                <button
                  type="button"
                  :class="[
                    'pv-seletor__aba',
                    'pv-seletor__aba--pecado',
                    { 'pv-seletor__aba--ativo': formulario.tipo === 'pecado' }
                  ]"
                  :aria-pressed="formulario.tipo === 'pecado'"
                  @click="mudarTipo('pecado')"
                >
                  <q-icon name="psychology" size="19px" aria-hidden="true" />
                  <span>Pecado</span>
                </button>

                <button
                  type="button"
                  :class="[
                    'pv-seletor__aba',
                    'pv-seletor__aba--virtude',
                    { 'pv-seletor__aba--ativo': formulario.tipo === 'virtude' }
                  ]"
                  :aria-pressed="formulario.tipo === 'virtude'"
                  @click="mudarTipo('virtude')"
                >
                  <q-icon name="spa" size="19px" aria-hidden="true" />
                  <span>Virtude</span>
                </button>
              </div>
            </div>

            <q-select
              v-model="formulario.tipoId"
              :options="opcoesTipos"
              emit-value
              map-options
              outlined
              :label="
                formulario.tipo === 'pecado' ? 'Qual pecado?' : 'Qual virtude?'
              "
              :placeholder="
                tiposDisponiveis.length
                  ? 'Selecione um tipo'
                  : 'Nenhum tipo cadastrado'
              "
              :disable="!tiposDisponiveis.length"
              :rules="[valor => !!valor || 'Selecione um tipo']"
              class="pv-select-tipo"
            >
              <template #option="scope">
                <q-item v-bind="scope.itemProps">
                  <q-item-section avatar class="pv-select-tipo__avatar">
                    <q-icon
                      :name="scope.opt.icone"
                      size="20px"
                      aria-hidden="true"
                    />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>{{ scope.opt.label }}</q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <div
              v-if="!tiposDisponiveis.length"
              class="pv-aviso-tipos"
              role="status"
            >
              <q-icon name="info" size="18px" aria-hidden="true" />
              <span>
                Nenhum tipo de {{ rotuloTipo }} cadastrado. Crie um tipo para
                continuar.
              </span>
              <q-btn
                flat
                dense
                no-caps
                label="Criar tipo"
                class="pv-link-btn"
                @click="emit('criar-tipo', formulario.tipo)"
              />
            </div>

            <div
              :class="[
                'pv-formulario__linha',
                { 'pv-formulario__linha--unica': formulario.tipo === 'virtude' }
              ]"
            >
              <q-input
                v-model="formulario.data"
                type="date"
                outlined
                :label="
                  formulario.tipo === 'pecado' ? 'Data' : 'Data de início'
                "
                :max="hojeISO"
                :rules="[valor => !!valor || 'Informe a data']"
                hide-bottom-space
                class="pv-campo-data"
              />

              <q-input
                v-if="formulario.tipo === 'pecado'"
                v-model="formulario.hora"
                type="time"
                outlined
                label="Hora"
                :rules="[valor => !!valor || 'Informe a hora']"
                hide-bottom-space
              />
            </div>

            <q-input
              v-model="formulario.descricao"
              type="textarea"
              outlined
              autogrow
              :label="
                formulario.tipo === 'pecado'
                  ? 'O que aconteceu? (opcional)'
                  : 'O que deseja cultivar? (opcional)'
              "
              :placeholder="
                formulario.tipo === 'pecado'
                  ? 'Conte brevemente o contexto, sem se cobrar demais.'
                  : 'Descreva a prática ou a intenção deste começo.'
              "
              maxlength="600"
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
            :disable="salvando || !tiposDisponiveis.length"
          />
        </div>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'

import type {
  DadosRegistroJornada,
  RegistroEmEdicao,
  TipoJornada,
  TipoPecadoVirtude
} from '../../interface/pecadoVirtudeInterface'
import { iconeDoTipo } from '../../utils/apresentacaoJornada'
import { formatarDataLocal, formatarHoraLocal } from '../../utils/dataJornada'

interface OpcaoTipo {
  label: string
  value: number
  icone: string
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    tipoInicial: TipoJornada
    tipoIdInicial?: number | null
    tiposPecado: TipoPecadoVirtude[]
    tiposVirtude: TipoPecadoVirtude[]
    edicao?: RegistroEmEdicao | null
    salvando?: boolean
  }>(),
  {
    tipoIdInicial: null,
    edicao: null,
    salvando: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [valor: boolean]
  salvar: [dados: DadosRegistroJornada]
  'criar-tipo': [tipo: TipoJornada]
}>()

const formRef = ref<{
  validate: () => Promise<boolean>
  resetValidation: () => void
} | null>(null)

const formulario = reactive<{
  tipo: TipoJornada
  tipoId: number | null
  descricao: string
  data: string
  hora: string
}>({
  tipo: 'pecado',
  tipoId: null,
  descricao: '',
  data: '',
  hora: ''
})

const hojeISO = ref(formatarDataLocal(new Date()))

const aberto = computed({
  get: () => props.modelValue,
  set: valor => emit('update:modelValue', valor)
})

const editando = computed(() => !!props.edicao)

const tiposDisponiveis = computed(() =>
  formulario.tipo === 'pecado' ? props.tiposPecado : props.tiposVirtude
)

const opcoesTipos = computed<OpcaoTipo[]>(() =>
  tiposDisponiveis.value.map(tipo => ({
    label: tipo.nome,
    value: tipo.id,
    icone: iconeDoTipo(tipo.nome, formulario.tipo)
  }))
)

const rotuloTipo = computed(() =>
  formulario.tipo === 'pecado' ? 'pecado' : 'virtude'
)

const titulo = computed(() => {
  if (editando.value) {
    return formulario.tipo === 'pecado' ? 'Editar pecado' : 'Editar virtude'
  }

  return formulario.tipo === 'pecado' ? 'Registrar pecado' : 'Registrar virtude'
})

const subtitulo = computed(() => {
  if (editando.value) {
    return 'Ajuste os detalhes deste registro. Ele continuará no mesmo lugar da sua história.'
  }

  return formulario.tipo === 'pecado'
    ? 'Olhe sem julgamento. Nomear o que aconteceu já é um passo.'
    : 'Escolha uma prática e marque o dia em que ela começa em você.'
})

const rotuloSalvar = computed(() => {
  if (editando.value) return 'Salvar alterações'
  return formulario.tipo === 'pecado' ? 'Registrar pecado' : 'Registrar prática'
})

const iconeCabecalho = computed(() => {
  const selecionado = tiposDisponiveis.value.find(
    tipo => tipo.id === formulario.tipoId
  )

  if (selecionado) return iconeDoTipo(selecionado.nome, formulario.tipo)

  return formulario.tipo === 'pecado' ? 'psychology' : 'spa'
})

watch(
  () => props.modelValue,
  abertoAgora => {
    if (abertoAgora) preencherFormulario()
  }
)

function preencherFormulario() {
  const agora = new Date()
  hojeISO.value = formatarDataLocal(agora)
  formulario.descricao = ''
  formulario.data = hojeISO.value
  formulario.hora = formatarHoraLocal(agora)

  if (props.edicao) {
    formulario.tipo = props.edicao.tipo

    if (props.edicao.tipo === 'pecado') {
      const registro = props.edicao.registro
      const ocorrencia = new Date(registro.ocorrido_em)

      formulario.tipoId = registro.pecado_tipo_id
      formulario.descricao = registro.descricao ?? ''
      formulario.data = formatarDataLocal(ocorrencia)
      formulario.hora = formatarHoraLocal(ocorrencia)
    } else {
      const registro = props.edicao.registro

      formulario.tipoId = registro.virtude_tipo_id
      formulario.descricao = registro.descricao ?? ''
      formulario.data = registro.data_inicio
      formulario.hora = ''
    }
  } else {
    formulario.tipo = props.tipoInicial

    const lista =
      formulario.tipo === 'pecado' ? props.tiposPecado : props.tiposVirtude
    const idInicialValido =
      props.tipoIdInicial !== null &&
      lista.some(tipo => tipo.id === props.tipoIdInicial)

    formulario.tipoId = idInicialValido
      ? props.tipoIdInicial
      : (lista[0]?.id ?? null)
  }

  nextTick(() => formRef.value?.resetValidation())
}

function fechar() {
  if (props.salvando) return
  emit('update:modelValue', false)
}

function mudarTipo(tipo: TipoJornada) {
  if (editando.value || formulario.tipo === tipo) return

  formulario.tipo = tipo

  const lista = tipo === 'pecado' ? props.tiposPecado : props.tiposVirtude
  formulario.tipoId = lista[0]?.id ?? null

  if (tipo === 'virtude') {
    formulario.hora = ''
  } else if (!formulario.hora) {
    formulario.hora = formatarHoraLocal(new Date())
  }

  formRef.value?.resetValidation()
}

async function enviar() {
  if (props.salvando || !formRef.value) return

  const valido = await formRef.value.validate()

  if (!valido || formulario.tipoId === null) return

  const dados: DadosRegistroJornada = {
    tipo: formulario.tipo,
    tipoId: formulario.tipoId,
    descricao: (formulario.descricao ?? '').trim(),
    data: formulario.data
  }

  if (formulario.tipo === 'pecado') {
    dados.hora = formulario.hora
  }

  emit('salvar', dados)
}
</script>
