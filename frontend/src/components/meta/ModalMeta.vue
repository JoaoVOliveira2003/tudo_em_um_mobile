<template>
  <q-dialog v-model="aberto" :persistent="salvando" transition-show="scale" transition-hide="scale">
    <q-card class="pv-dialogo pv-dialogo--virtude" aria-labelledby="titulo-modal-meta">
      <q-form ref="formRef" class="pv-dialogo__form" @submit="enviar">
        <div class="pv-dialogo__cabecalho">
          <span class="pv-dialogo__icone" aria-hidden="true">
            <q-icon name="flag" size="25px" />
          </span>
          <div class="pv-dialogo__titulo-grupo">
            <h2 id="titulo-modal-meta" class="pv-dialogo__titulo">{{ edicao ? 'Editar meta' : 'Nova meta' }}</h2>
            <p class="pv-dialogo__subtitulo">Defina onde quer chegar e até quando.</p>
          </div>
          <q-btn flat round dense icon="close" class="pv-dialogo__fechar" aria-label="Fechar formulário"
            :disable="salvando" @click="aberto = false" />
        </div>

        <div class="pv-dialogo__corpo">
          <div class="pv-formulario">
            <q-input v-model="formulario.titulo" outlined label="Título" maxlength="100"
              :rules="[valor => !!valor?.trim() || 'Informe o título']" />

            <q-select v-model="formulario.tipo_id" :options="opcoesTipo" emit-value map-options outlined
              label="Categoria" :rules="[valor => !!valor || 'Selecione a categoria']" />

            <q-select v-model="formulario.periodicidade_id" :options="opcoesPeriodicidade" emit-value map-options
              outlined label="Periodicidade" :rules="[valor => !!valor || 'Selecione a periodicidade']" />

            <div class="pv-formulario__linha">
              <q-input v-model.number="formulario.valor_objetivo" type="number" min="0" step="any" outlined
                label="Objetivo" :rules="[valor => Number(valor) > 0 || 'Maior que zero']" />
              <q-input v-model.number="formulario.meta_progresso" type="number" min="0" step="any" outlined
                label="Progresso atual" :rules="[valor => Number(valor) >= 0 || 'Não pode ser negativo']" />
            </div>

            <div class="pv-formulario__linha">
              <q-input v-model="formulario.data_inicio" type="date" outlined stack-label label="Início"
                :rules="[valor => !!valor || 'Informe a data']" />
              <q-input v-model="formulario.data_fim" type="date" outlined stack-label label="Fim (opcional)"
                :rules="[valor => !valor || valor >= formulario.data_inicio || 'Antes do início']" />
            </div>

            <q-select v-model="formulario.id_meta_pai" :options="opcoesPai" emit-value map-options outlined clearable
              label="Meta principal (opcional)" class="pv-campo" />

            <q-input v-model="formulario.descricao" type="textarea" outlined autogrow maxlength="600" counter
              label="Descrição (opcional)" />

            <q-toggle v-model="formulario.concluida" color="green-8" label="Meta concluída" />
          </div>
        </div>

        <div class="pv-dialogo__rodape">
          <q-btn flat no-caps label="Cancelar" class="pv-btn-secundario" :disable="salvando" @click="aberto = false" />
          <q-btn type="submit" unelevated no-caps class="pv-btn-acao" :loading="salvando"
            :label="edicao ? 'Salvar alterações' : 'Criar meta'" />
        </div>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'

export interface DadosMeta {
  titulo: string
  descricao: string
  tipo_id: number | null
  periodicidade_id: number | null
  valor_objetivo: number | null
  meta_progresso: number
  data_inicio: string
  data_fim: string | null
  concluida: boolean
  id_meta_pai: number | null
}

const props = defineProps<{
  modelValue: boolean
  metas: { id: number; titulo: string; id_meta_pai?: number | null }[]
  categorias: Record<number, string>
  periodicidades: Record<number, string>
  edicao?: (DadosMeta & { id: number }) | null
  salvando?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [valor: boolean]
  salvar: [dados: DadosMeta]
}>()

const aberto = computed({
  get: () => props.modelValue,
  set: valor => emit('update:modelValue', valor)
})

function formularioVazio(): DadosMeta {
  const agora = new Date()
  const hoje = new Date(agora.getTime() - agora.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  return {
    titulo: '',
    descricao: '',
    tipo_id: null,
    periodicidade_id: null,
    valor_objetivo: null,
    meta_progresso: 0,
    data_inicio: hoje,
    data_fim: null,
    concluida: false,
    id_meta_pai: null
  }
}

const formulario = reactive<DadosMeta>(formularioVazio())
const formRef = ref<{ resetValidation: () => void } | null>(null)

const paraOpcoes = (mapa: Record<number, string>) =>
  Object.entries(mapa).map(([id, label]) => ({ value: Number(id), label }))

const opcoesTipo = computed(() => paraOpcoes(props.categorias))
const opcoesPeriodicidade = computed(() => paraOpcoes(props.periodicidades))

// a própria meta e suas descendentes não podem ser o pai (criaria um ciclo)
const opcoesPai = computed(() => {
  const bloqueadas = new Set<number>()

  function bloquear(id: number) {
    if (bloqueadas.has(id)) return
    bloqueadas.add(id)
    props.metas.filter(meta => meta.id_meta_pai === id).forEach(meta => bloquear(meta.id))
  }

  if (props.edicao) bloquear(props.edicao.id)

  return props.metas
    .filter(meta => !bloqueadas.has(meta.id))
    .map(meta => ({ value: meta.id, label: meta.titulo }))
})

watch(
  () => props.modelValue,
  abriu => {
    if (!abriu) return

    Object.assign(formulario, formularioVazio())

    if (props.edicao) {
      // copia só os campos do formulário
      for (const campo of Object.keys(formulario) as (keyof DadosMeta)[]) {
        Object.assign(formulario, { [campo]: props.edicao[campo] ?? formulario[campo] })
      }
    }

    formRef.value?.resetValidation()
  }
)

// q-form só emite "submit" depois que todas as regras passam
function enviar() {
  if (props.salvando) return

  emit('salvar', {
    ...formulario,
    titulo: formulario.titulo.trim(),
    descricao: (formulario.descricao ?? '').trim(),
    meta_progresso: Number(formulario.meta_progresso),
    data_fim: formulario.data_fim || null,
    id_meta_pai: formulario.id_meta_pai ?? null
  })
}
</script>
