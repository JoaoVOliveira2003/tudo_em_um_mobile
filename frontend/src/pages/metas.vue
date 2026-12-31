<template>
  <q-page class="pv-pagina pv-tema-virtude">
    <div class="pv-conteudo">
      <header class="pv-cabecalho">
        <div class="pv-cabecalho__texto">
          <p class="pv-eyebrow">Planejamento pessoal</p>
          <h1 class="pv-titulo">Minhas metas</h1>
          <p class="pv-subtitulo">Acompanhe seus objetivos e o quanto já avançou em cada um.</p>
        </div>

        <q-btn v-if="!carregando && !erro" unelevated no-caps icon="add" label="Nova meta"
          class="pv-btn-primario pv-botao-cabecalho" @click="abrirNovaMeta" />
      </header>

      <calendario v-model="dataSelecionada" class="q-mb-lg" />

      <div v-if="carregando" aria-busy="true">
        <div v-for="numero in 3" :key="numero" class="pv-esqueleto pv-esqueleto--cartao q-mb-md" />
      </div>

      <div v-else-if="erro" class="pv-erro" role="alert">
        <h2 class="pv-erro__titulo">Não foi possível carregar suas metas</h2>
        <p class="pv-erro__texto">{{ erro }}</p>
        <q-btn unelevated no-caps icon="refresh" label="Tentar novamente" class="pv-btn-acao" @click="carregarMetas" />
      </div>

      <template v-else>
        <div class="pv-seletor" role="group" aria-label="Filtrar metas">
          <button v-for="filtro in filtros" :key="filtro.value" type="button"
            class="pv-seletor__aba pv-seletor__aba--virtude"
            :class="{ 'pv-seletor__aba--ativo': filtroSelecionado === filtro.value }"
            :aria-pressed="filtroSelecionado === filtro.value" @click="filtroSelecionado = filtro.value">
            {{ filtro.label }}
          </button>
        </div>

        <section class="pv-secao" aria-labelledby="titulo-objetivos">
          <div class="pv-secao__cabecalho">
            <h2 id="titulo-objetivos" class="pv-secao__titulo">Objetivos</h2>
            <span class="pv-contexto">
              {{ metasFiltradas.length }} {{ metasFiltradas.length === 1 ? 'meta' : 'metas' }}
            </span>
          </div>

          <div v-if="!metasFiltradas.length" class="pv-vazio">
            <span class="pv-vazio__icone"><q-icon name="flag" size="30px" /></span>
            <h3 class="pv-vazio__titulo">Nenhuma meta encontrada</h3>
            <p class="pv-vazio__texto">Crie uma meta ou escolha outro filtro.</p>
            <q-btn unelevated no-caps icon="add" label="Nova meta" class="pv-btn-acao" @click="abrirNovaMeta" />
          </div>

          <div v-else class="column q-gutter-y-md">
            <q-card v-for="meta in metasFiltradas" :key="meta.id" flat class="cartao-meta">
              <MetaItem :meta="meta" @editar="abrirEdicao" @excluir="pedirExclusao" />
            </q-card>
          </div>
        </section>
      </template>
    </div>

    <q-btn v-if="!carregando && !erro" round unelevated icon="add" class="pv-fab" aria-label="Nova meta"
      @click="abrirNovaMeta" />

    <ModalMeta v-model="modalAberto" :metas="dados" :categorias="categorias" :periodicidades="periodicidades"
      :edicao="metaEmEdicao" :salvando="salvando" @salvar="salvarMeta" />

    <ModalConfirmacao v-model="confirmacaoAberta" titulo="Excluir esta meta?" :mensagem="mensagemExclusao"
      rotulo-confirmar="Excluir meta" :carregando="excluindo" @confirmar="confirmarExclusao" />
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useQuasar } from 'quasar'
import ModalConfirmacao from '../components/pecados/ModalConfirmacao.vue'
import { editar } from '../../services/meta/editar'
import { salvar } from '../../services/meta/salvar'
import { apagar } from '../../services/meta/apagar'
import calendario from '../components/calendario.vue'
import MetaItem, { type MetaArvore } from '../components/meta/MetaItem.vue'
import ModalMeta, { type DadosMeta } from '../components/meta/ModalMeta.vue'
import { getDados } from '../../services/meta/getDados'
import '../css/style.scss'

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

const dataSelecionada = ref('')
const dados = ref<MetaInterface[]>([])
const carregando = ref(true)
const erro = ref('')
const modalAberto = ref(false)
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

// monta a árvore inteira, com qualquer quantidade de níveis
const metas = computed<MetaArvore[]>(() => {
  const nos = new Map<number, MetaArvore>(
    dados.value.map(meta => [
      meta.id,
      {
        ...meta,
        categoria: categorias[meta.tipo_id] ?? 'Não encontrado',
        periodicidade: periodicidades[meta.periodicidade_id] ?? 'Não encontrado',
        filhas: [],
      },
    ])
  )
  const raizes: MetaArvore[] = []

  for (const no of nos.values()) {
    const pai = no.id_meta_pai ? nos.get(no.id_meta_pai) : undefined

    if (pai) pai.filhas.push(no)
    else raizes.push(no)
  }

  return raizes
})

// mantém a meta se ela ou alguma descendente passar no filtro
function filtrar(lista: MetaArvore[], concluida: boolean): MetaArvore[] {
  return lista.flatMap(meta => {
    const filhas = filtrar(meta.filhas, concluida)

    return meta.concluida === concluida || filhas.length ? [{ ...meta, filhas }] : []
  })
}

const metasFiltradas = computed(() => {
  if (filtroSelecionado.value === 'todas') return metas.value

  return filtrar(metas.value, filtroSelecionado.value === 'concluidas')
})

const $q = useQuasar()
const metaEmEdicao = ref<(DadosMeta & { id: number }) | null>(null)
const salvando = ref(false)
const confirmacaoAberta = ref(false)
const idParaExcluir = ref<number | null>(null)
const mensagemExclusao = ref('')
const excluindo = ref(false)

function avisar(mensagem: string, color = 'green-9') {
  $q.notify({ message: mensagem, color, position: 'top' })
}

function abrirNovaMeta() {
  metaEmEdicao.value = null
  modalAberto.value = true
}

function abrirEdicao(id: number) {
  const meta = dados.value.find(item => item.id === id)
  if (!meta) return

  metaEmEdicao.value = {
    ...meta,
    descricao: meta.descricao ?? '',
    data_fim: meta.data_fim ?? null,
    id_meta_pai: meta.id_meta_pai ?? null,
  }
  modalAberto.value = true
}

// ids da meta e de todas as descendentes
function idsDoRamo(id: number, ids = new Set<number>()) {
  if (ids.has(id)) return ids

  ids.add(id)
  dados.value.filter(meta => meta.id_meta_pai === id).forEach(meta => idsDoRamo(meta.id, ids))

  return ids
}

function pedirExclusao(id: number) {
  const titulo = dados.value.find(meta => meta.id === id)?.titulo
  const submetas = idsDoRamo(id).size - 1

  idParaExcluir.value = id
  mensagemExclusao.value = `A meta “${titulo}”${submetas ? ` e suas ${submetas} submeta(s)` : ''} será excluída permanentemente.`
  confirmacaoAberta.value = true
}

async function confirmarExclusao() {
  const id = idParaExcluir.value
  if (id === null) return

  excluindo.value = true

  try {
    await apagar(id)

    const removidas = idsDoRamo(id)
    dados.value = dados.value.filter(meta => !removidas.has(meta.id))
    confirmacaoAberta.value = false
    avisar('Meta excluída.')
  } catch (error) {
    avisar(error instanceof Error ? error.message : 'Não foi possível excluir.', 'negative')
  } finally {
    excluindo.value = false
  }
}

async function salvarMeta(entrada: DadosMeta) {
  salvando.value = true

  try {
    const edicao = metaEmEdicao.value
    const salva = edicao ? await editar(edicao.id, entrada) : await criar(entrada)
    // o formulário só envia depois de validar categoria, periodicidade e objetivo
    const meta = { ...salva, data_fim: salva.data_fim ?? undefined } as MetaInterface

    dados.value = edicao
      ? dados.value.map(item => (item.id === meta.id ? meta : item))
      : [...dados.value, meta]

    modalAberto.value = false
    avisar(edicao ? 'Meta atualizada.' : 'Meta criada.')
  } catch (error) {
    avisar(error instanceof Error ? error.message : 'Não foi possível salvar.', 'negative')
  } finally {
    salvando.value = false
  }
}

async function carregarMetas() {
  carregando.value = true
  erro.value = ''

  try {
    dados.value = await getDados()
  } catch (error) {
    console.error('Erro ao carregar metas:', error)
    erro.value = 'Verifique sua conexão e tente novamente.'
  } finally {
    carregando.value = false
  }
}

onMounted(carregarMetas)
</script>

<style scoped>
.cartao-meta {
  overflow: hidden;
  border: 1px solid var(--pv-line);
  border-radius: 20px;
  background: var(--pv-surface);
  box-shadow: var(--pv-shadow-card);
}
</style>
