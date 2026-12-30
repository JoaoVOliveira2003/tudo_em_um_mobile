<template>
  <q-page padding>
    <div class="text-h5 text-weight-bold text-green-10 q-mb-md">
      Minhas metas
    </div>

    <calendario v-model="dataSelecionada" class="q-mb-xl" />

    <div class="row items-center justify-between q-mb-md">
      <div class="text-subtitle1 text-weight-bold text-green-10">
        Objetivos
      </div>

      <q-btn outline color="green-8" icon="filter_list" label="Filtrar">
        <q-menu>
          <q-list style="min-width: 150px">
            <q-item v-for="filtro in filtros" :key="filtro.value" clickable v-close-popup
              @click="filtroSelecionado = filtro.value">
              <q-item-section>
                {{ filtro.label }}
              </q-item-section>

              <q-item-section side v-if="filtroSelecionado === filtro.value">
                <q-icon name="check" color="green-8" />
              </q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>
    </div>

    <div v-if="carregando" class="row justify-center q-pa-xl">
      <q-spinner color="green-8" size="48px" />
    </div>

    <div v-else-if="metasFiltradas.length === 0" class="text-center q-pa-xl text-grey-7">
      <q-icon name="flag" size="48px" class="q-mb-sm" />
      <div>Nenhuma meta encontrada.</div>
    </div>

    <div v-else class="column q-gutter-y-md">
      <q-card v-for="meta in metasFiltradas" :key="meta.id" flat bordered>
        <q-expansion-item group="metas" header-class="text-green-10">
          <template #header>
            <q-item-section>
              <q-item-label class="text-subtitle1 text-weight-bold">
                {{ meta.titulo }}
              </q-item-label>

              <q-item-label caption>
                {{ meta.categoria }} • {{ meta.periodicidade }}
              </q-item-label>
            </q-item-section>

            <q-item-section side>
              <q-icon :name="meta.concluida ? 'check_circle' : 'pending'"
                :color="meta.concluida ? 'green-8' : 'orange-8'" size="sm" />
            </q-item-section>
          </template>

          <q-separator />

          <q-card-section>
            <div v-if="meta.descricao" class="text-body2 q-mb-md">
              {{ meta.descricao }}
            </div>

            <div class="row justify-between q-mb-xs">
              <span class="text-caption text-grey-8">Progresso</span>
              <span class="text-caption text-weight-bold">
                {{ calcularProgresso(meta) }}%
              </span>
            </div>

            <q-linear-progress :value="calcularProgresso(meta) / 100" color="green-7" track-color="grey-3" rounded
              size="8px" />

            <div class="row justify-between q-mt-sm text-caption text-grey-7">
              <span>{{ meta.meta_progresso }} / {{ meta.valor_objetivo }}</span>
              <span v-if="meta.data_fim">
                Até {{ formatarData(meta.data_fim) }}
              </span>
            </div>
          </q-card-section>

          <q-separator v-if="meta.filhas?.length" />

          <q-list v-if="meta.filhas?.length" dense>
            <q-item-label header class="text-green-9 text-weight-bold">
              Metas relacionadas
            </q-item-label>

            <q-item v-for="filha in meta.filhas" :key="filha.id">
              <q-item-section>
                <q-item-label>{{ filha.titulo }}</q-item-label>
                <q-item-label caption>
                  {{ filha.categoria }} • {{ filha.periodicidade }}
                </q-item-label>
              </q-item-section>

              <q-item-section side>
                <q-icon :name="filha.concluida ? 'check_circle' : 'radio_button_unchecked'"
                  :color="filha.concluida ? 'green-8' : 'grey-6'" />
              </q-item-section>
            </q-item>
          </q-list>
        </q-expansion-item>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import calendario from '../components/calendario.vue'
import { getDados } from '../../services/meta/getDados'

interface MetaInterface {
  id: number
  id_meta_pai?: number | null
  titulo: string
  descricao?: string
  tipo_id: number
  periodicidade_id: number
  valor_objetivo: number
  meta_progresso: number
  data_inicio: string
  data_fim?: string
  concluida: boolean
}

interface MetaExibicao extends MetaInterface {
  categoria: string
  periodicidade: string
  filhas?: MetaExibicao[]
}

const dataSelecionada = ref('')
const dados = ref<MetaInterface[]>([])
const carregando = ref(true)

const filtroSelecionado = ref('todas')

const filtros = [
  { label: 'Todas', value: 'todas' },
  { label: 'Pendentes', value: 'pendentes' },
  { label: 'Concluídas', value: 'concluidas' },
]

const categorias: Record<number, string> = {
  1: 'Exercício',
  2: 'Saúde',
  3: 'Monetária',
  4: 'Outras',
}

const periodicidades: Record<number, string> = {
  1: 'Diária',
  2: 'Semanal',
  3: 'Mensal',
  4: 'Anual',
}

const metas = computed<MetaExibicao[]>(() => {
  return dados.value
    .filter(meta => !meta.id_meta_pai)
    .map(meta => ({
      ...meta,
      categoria: categorias[meta.tipo_id] ?? 'Não encontrado',
      periodicidade: periodicidades[meta.periodicidade_id] ?? 'Não encontrado',
      filhas: dados.value
        .filter(filha => filha.id_meta_pai === meta.id)
        .map(filha => ({
          ...filha,
          categoria: categorias[filha.tipo_id] ?? 'Não encontrado',
          periodicidade: periodicidades[filha.periodicidade_id] ?? 'Não encontrado',
        })),
    }))
})

const metasFiltradas = computed(() => {
  if (filtroSelecionado.value === 'pendentes') {
    return metas.value.filter(meta => !meta.concluida)
  }

  if (filtroSelecionado.value === 'concluidas') {
    return metas.value.filter(meta => meta.concluida)
  }

  return metas.value
})

function calcularProgresso(meta: MetaInterface) {
  if (!meta.valor_objetivo) return 0

  return Math.min(
    100,
    Math.round((Number(meta.meta_progresso) / Number(meta.valor_objetivo)) * 100)
  )
}

function formatarData(data: string) {
  return new Date(`${data}T00:00:00`).toLocaleDateString('pt-BR')
}

onMounted(async () => {
  try {
    dados.value = await getDados()
  } catch (error) {
    console.error('Erro ao carregar metas:', error)
  } finally {
    carregando.value = false
  }
})
</script>
