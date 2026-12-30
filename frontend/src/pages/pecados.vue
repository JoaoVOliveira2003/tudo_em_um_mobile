<template>
  <q-page
    class="pv-pagina"
    :class="abaAtiva === 'pecado' ? 'pv-tema-pecado' : 'pv-tema-virtude'"
  >
    <div class="pv-conteudo">
      <header class="pv-cabecalho">
        <div class="pv-cabecalho__texto">
          <p class="pv-eyebrow">Diário de consciência</p>
          <h1 class="pv-titulo">Pecados <em>&</em> Virtudes</h1>
          <p class="pv-subtitulo">
            Observe suas escolhas com honestidade e cultive, dia após dia, o que
            faz bem.
          </p>
        </div>

        <q-btn
          v-if="!carregando && !erroCarregamento"
          unelevated
          no-caps
          icon="add"
          label="Novo registro"
          class="pv-btn-primario pv-botao-cabecalho"
          @click="abrirNovoRegistro()"
        />
      </header>

      <div
        v-if="carregando"
        class="pv-carregando"
        aria-live="polite"
        aria-busy="true"
      >
        <span class="pv-sr-only">Carregando seu diário...</span>
        <div class="pv-esqueleto pv-esqueleto--resumo" aria-hidden="true" />
        <div class="pv-esqueleto pv-esqueleto--abas" aria-hidden="true" />
        <div class="pv-esqueleto pv-esqueleto--secao" aria-hidden="true" />
        <div class="pv-esqueleto-grade" aria-hidden="true">
          <div
            v-for="numero in 4"
            :key="numero"
            class="pv-esqueleto pv-esqueleto--cartao"
          />
        </div>
      </div>

      <div v-else-if="erroCarregamento" class="pv-erro" role="alert">
        <span class="pv-vazio__icone pv-vazio__icone--erro" aria-hidden="true">
          <q-icon name="cloud_off" size="30px" />
        </span>
        <h2 class="pv-erro__titulo">Não foi possível abrir seu diário</h2>
        <p class="pv-erro__texto">{{ erroCarregamento }}</p>
        <q-btn
          unelevated
          no-caps
          icon="refresh"
          label="Tentar novamente"
          class="pv-btn-acao"
          @click="carregarDadosIniciais"
        />
      </div>

      <template v-else>
        <section class="pv-resumo" :aria-label="`Resumo de ${mesReferencia}`">
          <div class="pv-resumo__topo">
            <span class="pv-resumo__periodo">
              <q-icon name="calendar_today" size="14px" aria-hidden="true" />
              {{ mesReferencia }}
            </span>
            <span class="pv-resumo__selo">
              <q-icon name="auto_awesome" size="13px" aria-hidden="true" />
              Seu mês
            </span>
          </div>

          <div class="pv-resumo__metricas">
            <div class="pv-metrica pv-metrica--pecado">
              <span class="pv-metrica__rotulo">
                <span class="pv-metrica__ponto" aria-hidden="true" />
                Pecados
              </span>
              <strong class="pv-metrica__valor">{{ pecadosMes }}</strong>
              <span class="pv-metrica__nota">
                {{ pecadosMes === 1 ? 'registro no mês' : 'registros no mês' }}
              </span>
            </div>

            <span class="pv-resumo__divisor" aria-hidden="true" />

            <div class="pv-metrica pv-metrica--virtude">
              <span class="pv-metrica__rotulo">
                <span class="pv-metrica__ponto" aria-hidden="true" />
                Virtudes
              </span>
              <strong class="pv-metrica__valor">{{ virtudesMes }}</strong>
              <span class="pv-metrica__nota">
                {{ virtudesMes === 1 ? 'registro no mês' : 'registros no mês' }}
              </span>
            </div>
          </div>

          <div class="pv-resumo__barra" role="img" :aria-label="rotuloBarra">
            <template v-if="totalMes > 0">
              <span
                v-if="pecadosMes > 0"
                class="pv-resumo__barra--pecado"
                :style="{ flexGrow: pecadosMes }"
              />
              <span
                v-if="virtudesMes > 0"
                class="pv-resumo__barra--virtude"
                :style="{ flexGrow: virtudesMes }"
              />
            </template>
            <span v-else class="pv-resumo__vazio" />
          </div>

          <p class="pv-resumo__mensagem">
            <q-icon name="eco" size="16px" aria-hidden="true" />
            <span>{{ mensagemResumo }}</span>
          </p>
        </section>

        <div
          class="pv-seletor"
          role="tablist"
          aria-label="Alternar entre pecados e virtudes"
        >
          <button
            v-for="aba in ABAS"
            :id="`pv-aba-${aba.id}`"
            :key="aba.id"
            type="button"
            role="tab"
            :aria-selected="abaAtiva === aba.id"
            aria-controls="pv-painel-jornada"
            :aria-label="`${aba.rotulo}: ${contagemDaAba(aba.id)} ${
              contagemDaAba(aba.id) === 1 ? 'registro' : 'registros'
            } neste mês`"
            :tabindex="abaAtiva === aba.id ? 0 : -1"
            :class="[
              'pv-seletor__aba',
              `pv-seletor__aba--${aba.id}`,
              { 'pv-seletor__aba--ativo': abaAtiva === aba.id }
            ]"
            @click="selecionarAba(aba.id)"
            @keydown.right.prevent="moverAba(1)"
            @keydown.left.prevent="moverAba(-1)"
            @keydown.home.prevent="selecionarAba('pecado', true)"
            @keydown.end.prevent="selecionarAba('virtude', true)"
          >
            <q-icon :name="aba.icone" size="19px" aria-hidden="true" />
            <span>{{ aba.rotulo }}</span>
            <span class="pv-seletor__contagem" aria-hidden="true">
              {{ contagemDaAba(aba.id) }}
            </span>
          </button>
        </div>

        <div
          id="pv-painel-jornada"
          class="pv-painel"
          role="tabpanel"
          :aria-labelledby="`pv-aba-${abaAtiva}`"
        >
          <section class="pv-secao" aria-labelledby="pv-titulo-tipos">
            <div class="pv-secao__cabecalho">
              <div>
                <p class="pv-sobretitulo">{{ sobretituloTipos }}</p>
                <h2 id="pv-titulo-tipos" class="pv-secao__titulo">
                  {{ tituloTipos }}
                </h2>
              </div>
              <span class="pv-contexto">
                {{ totalTipos }} {{ totalTipos === 1 ? 'tipo' : 'tipos' }}
              </span>
            </div>

            <div v-if="tiposAtivos.length" class="pv-grade-tipos">
              <article
                v-for="tipo in tiposAtivos"
                :key="tipo.id"
                class="pv-cartao-tipo"
              >
                <div class="pv-cartao-tipo__topo">
                  <span class="pv-icone-tipo" aria-hidden="true">
                    <q-icon
                      :name="iconeDoTipo(tipo.nome, abaAtiva)"
                      size="22px"
                    />
                  </span>

                  <div
                    :class="[
                      'pv-cartao-tipo__contagem',
                      {
                        'pv-cartao-tipo__contagem--ativa':
                          (contagemMensalPorTipo[tipo.id] ?? 0) > 0
                      }
                    ]"
                  >
                    <strong>{{ contagemMensalPorTipo[tipo.id] ?? 0 }}</strong>
                    <span>no mês</span>
                  </div>

                  <q-btn
                    flat
                    round
                    dense
                    icon="more_vert"
                    size="sm"
                    class="pv-cartao-tipo__menu"
                    :aria-label="`Mais ações para ${tipo.nome}`"
                  >
                    <q-menu
                      auto-close
                      anchor="bottom right"
                      self="top right"
                      class="pv-menu-acao"
                    >
                      <q-list dense style="min-width: 176px">
                        <q-item
                          v-ripple
                          clickable
                          v-close-popup
                          @click="abrirEdicaoTipo(tipo)"
                        >
                          <q-item-section avatar>
                            <q-icon
                              name="edit"
                              size="18px"
                              aria-hidden="true"
                            />
                          </q-item-section>
                          <q-item-section>Editar tipo</q-item-section>
                        </q-item>

                        <q-item
                          v-ripple
                          clickable
                          v-close-popup
                          class="pv-menu-item--perigo"
                          @click="pedirExclusaoTipo(tipo)"
                        >
                          <q-item-section avatar>
                            <q-icon
                              name="delete_outline"
                              size="18px"
                              aria-hidden="true"
                            />
                          </q-item-section>
                          <q-item-section>Excluir tipo</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-btn>
                </div>

                <h3 class="pv-cartao-tipo__nome">{{ tipo.nome }}</h3>
                <p class="pv-cartao-tipo__descricao">
                  {{ tipo.descricao || 'Sem descrição.' }}
                </p>

                <q-btn
                  flat
                  no-caps
                  icon="add"
                  :label="
                    abaAtiva === 'pecado' ? 'Registrar' : 'Registrar prática'
                  "
                  :aria-label="`Registrar ${
                    abaAtiva === 'pecado' ? 'ocorrência' : 'prática'
                  } de ${tipo.nome}`"
                  class="pv-cartao-tipo__acao"
                  @click="abrirNovoRegistro(tipo.id)"
                />
              </article>

              <button
                type="button"
                class="pv-cartao-adicionar"
                @click="abrirModalTipo(abaAtiva)"
              >
                <q-icon
                  name="add_circle_outline"
                  size="24px"
                  aria-hidden="true"
                />
                <span>
                  {{
                    abaAtiva === 'pecado'
                      ? 'Adicionar pecado'
                      : 'Adicionar virtude'
                  }}
                </span>
              </button>
            </div>

            <div v-else class="pv-vazio">
              <span class="pv-vazio__icone" aria-hidden="true">
                <q-icon
                  :name="abaAtiva === 'pecado' ? 'psychology' : 'spa'"
                  size="30px"
                />
              </span>
              <h3 class="pv-vazio__titulo">
                {{
                  abaAtiva === 'pecado'
                    ? 'Nenhum pecado cadastrado'
                    : 'Nenhuma virtude cadastrada'
                }}
              </h3>
              <p class="pv-vazio__texto">
                {{
                  abaAtiva === 'pecado'
                    ? 'Adicione um tipo para começar a observar seus padrões com mais clareza.'
                    : 'Adicione uma virtude para começar a cultivar o que importa para você.'
                }}
              </p>
              <q-btn
                unelevated
                no-caps
                icon="add"
                :label="
                  abaAtiva === 'pecado'
                    ? 'Adicionar pecado'
                    : 'Adicionar virtude'
                "
                class="pv-btn-acao"
                @click="abrirModalTipo(abaAtiva)"
              />
            </div>
          </section>

          <section
            class="pv-secao pv-secao--registros"
            aria-labelledby="pv-titulo-registros"
          >
            <div class="pv-registros__topo">
              <div>
                <p class="pv-sobretitulo">Sua história</p>
                <h2 id="pv-titulo-registros" class="pv-secao__titulo">
                  Registros recentes
                </h2>
              </div>

              <label
                class="pv-filtro"
                :class="{ 'pv-filtro--desabilitado': !tiposAtivos.length }"
              >
                <span class="pv-sr-only">Filtrar registros por tipo</span>
                <q-icon name="filter_list" size="18px" aria-hidden="true" />
                <select
                  v-model.number="filtroTipoId"
                  :disabled="!tiposAtivos.length"
                >
                  <option :value="0">Todos os tipos</option>
                  <option
                    v-for="tipo in tiposAtivos"
                    :key="tipo.id"
                    :value="tipo.id"
                  >
                    {{ tipo.nome }}
                  </option>
                </select>
                <q-icon name="expand_more" size="18px" aria-hidden="true" />
              </label>
            </div>

            <div
              v-if="historicoVisivel.length"
              id="pv-linha-tempo"
              class="pv-linha-tempo"
            >
              <article
                v-for="item in historicoVisivel"
                :key="`${item.tipo}-${item.id}`"
                class="pv-item-registro"
              >
                <span class="pv-item-registro__marcador" aria-hidden="true">
                  <q-icon :name="item.icone" size="19px" />
                </span>

                <div class="pv-item-registro__cartao">
                  <div class="pv-item-registro__cabecalho">
                    <h3 class="pv-item-registro__nome">{{ item.nomeTipo }}</h3>

                    <p class="pv-item-registro__data">
                      <q-icon
                        :name="item.tipo === 'pecado' ? 'schedule' : 'event'"
                        size="14px"
                        aria-hidden="true"
                      />
                      <time :datetime="item.dataHora">{{
                        item.dataTexto
                      }}</time>
                    </p>

                    <q-btn
                      flat
                      round
                      dense
                      icon="more_horiz"
                      size="sm"
                      class="pv-item-registro__menu"
                      :aria-label="`Ações do registro de ${item.nomeTipo}`"
                    >
                      <q-menu
                        auto-close
                        anchor="bottom right"
                        self="top right"
                        class="pv-menu-acao"
                      >
                        <q-list dense style="min-width: 164px">
                          <q-item
                            v-ripple
                            clickable
                            v-close-popup
                            @click="abrirEdicaoRegistro(item)"
                          >
                            <q-item-section avatar>
                              <q-icon
                                name="edit"
                                size="18px"
                                aria-hidden="true"
                              />
                            </q-item-section>
                            <q-item-section>Editar registro</q-item-section>
                          </q-item>

                          <q-item
                            v-ripple
                            clickable
                            v-close-popup
                            class="pv-menu-item--perigo"
                            @click="pedirExclusaoRegistro(item)"
                          >
                            <q-item-section avatar>
                              <q-icon
                                name="delete_outline"
                                size="18px"
                                aria-hidden="true"
                              />
                            </q-item-section>
                            <q-item-section>Excluir registro</q-item-section>
                          </q-item>
                        </q-list>
                      </q-menu>
                    </q-btn>
                  </div>

                  <p v-if="item.descricao" class="pv-item-registro__descricao">
                    {{ item.descricao }}
                  </p>
                  <p v-else class="pv-item-registro__sem-nota">Sem anotação</p>
                </div>
              </article>
            </div>

            <div v-else class="pv-vazio pv-vazio--registros">
              <span class="pv-vazio__icone" aria-hidden="true">
                <q-icon
                  :name="
                    filtroTipoId
                      ? 'inbox'
                      : abaAtiva === 'pecado'
                        ? 'history_edu'
                        : 'self_improvement'
                  "
                  size="30px"
                />
              </span>

              <template v-if="filtroTipoId">
                <h3 class="pv-vazio__titulo">
                  Nenhum registro para {{ nomeFiltroAtivo }}
                </h3>
                <p class="pv-vazio__texto">
                  Escolha outro tipo ou volte a ver todos os registros.
                </p>
                <q-btn
                  flat
                  no-caps
                  icon="clear_all"
                  label="Ver todos os tipos"
                  class="pv-btn-texto"
                  @click="filtroTipoId = 0"
                />
              </template>

              <template v-else-if="!tiposAtivos.length">
                <h3 class="pv-vazio__titulo">Seus registros aparecerão aqui</h3>
                <p class="pv-vazio__texto">
                  Assim que você criar um tipo e fizer o primeiro registro, ele
                  ficará visível nesta linha do tempo.
                </p>
              </template>

              <template v-else>
                <h3 class="pv-vazio__titulo">
                  {{
                    abaAtiva === 'pecado'
                      ? 'Nenhum pecado registrado'
                      : 'Nenhuma prática registrada'
                  }}
                </h3>
                <p class="pv-vazio__texto">
                  {{
                    abaAtiva === 'pecado'
                      ? 'Quando algo pesar, registre aqui. Sem culpa, com honestidade.'
                      : 'Comece com um pequeno gesto e registre sua primeira prática.'
                  }}
                </p>
                <q-btn
                  unelevated
                  no-caps
                  icon="add"
                  :label="
                    abaAtiva === 'pecado'
                      ? 'Registrar pecado'
                      : 'Registrar prática'
                  "
                  class="pv-btn-acao"
                  @click="abrirNovoRegistro()"
                />
              </template>
            </div>

            <div
              v-if="historicoCompleto.length > LIMITE_HISTORICO"
              class="pv-mais"
            >
              <q-btn
                flat
                no-caps
                :icon="mostrarTodos ? 'expand_less' : 'expand_more'"
                :label="
                  mostrarTodos
                    ? 'Mostrar menos'
                    : `Ver todos os registros (${historicoCompleto.length})`
                "
                :aria-expanded="mostrarTodos"
                aria-controls="pv-linha-tempo"
                class="pv-btn-texto"
                @click="mostrarTodos = !mostrarTodos"
              />
            </div>
          </section>

          <p class="pv-rodape">
            <q-icon name="favorite_border" size="13px" aria-hidden="true" />
            <span>Cada registro é um passo. Recomeçar também conta.</span>
          </p>
        </div>
      </template>
    </div>

    <q-btn
      v-if="!carregando && !erroCarregamento"
      round
      unelevated
      icon="add"
      class="pv-fab"
      aria-label="Novo registro"
      @click="abrirNovoRegistro()"
    />

    <ModalTipo
      v-model="modalTipoAberto"
      :tipo-jornada="tipoJornadaModalTipo"
      :tipo-em-edicao="tipoEmEdicao"
      :salvando="salvandoTipo"
      @salvar="salvarTipoFormulario"
    />

    <ModalRegistro
      v-model="modalRegistroAberto"
      :tipo-inicial="tipoInicialRegistro"
      :tipo-id-inicial="tipoIdInicialRegistro"
      :tipos-pecado="dados?.pecado_tipos ?? []"
      :tipos-virtude="dados?.virtude_tipos ?? []"
      :edicao="registroEmEdicao"
      :salvando="salvandoRegistro"
      @salvar="salvarRegistroFormulario"
      @criar-tipo="abrirTipoAPartirDoRegistro"
    />

    <ModalConfirmacao
      v-model="modalConfirmacaoAberto"
      :titulo="confirmacao?.titulo ?? ''"
      :mensagem="confirmacao?.mensagem ?? ''"
      :rotulo-confirmar="confirmacao?.rotuloConfirmar ?? 'Excluir'"
      :carregando="executandoExclusao"
      @confirmar="confirmarExclusao"
    />
  </q-page>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useQuasar } from 'quasar'

import ModalConfirmacao from '../components/pecados/ModalConfirmacao.vue'
import ModalRegistro from '../components/pecados/ModalRegistro.vue'
import ModalTipo from '../components/pecados/ModalTipo.vue'
import type {
  DadosJornada,
  DadosRegistroJornada,
  DadosTipoJornada,
  RegistroEmEdicao,
  RegistroPecado,
  RegistroVirtude,
  TipoJornada,
  TipoPecadoVirtude
} from '../interface/pecadoVirtudeInterface'
import {
  descreverPeriodo,
  formatarDataCurta,
  iconeDoTipo,
  rotuloDiaRelativo
} from '../utils/apresentacaoJornada'
import {
  estaNoMes,
  formatarDataLocal,
  formatarHoraLocal
} from '../utils/dataJornada'
import { apagarRegistro } from '../../services/pecadosVirtudes/apagarRegistro'
import { apagarTipo } from '../../services/pecadosVirtudes/apagarTipo'
import { editarRegistro } from '../../services/pecadosVirtudes/editarRegistro'
import { editarTipo } from '../../services/pecadosVirtudes/editarTipo'
import { getDados } from '../../services/pecadosVirtudes/getDados'
import { criarRegistro } from '../../services/pecadosVirtudes/salvarRegistro'
import { salvarTipo } from '../../services/pecadosVirtudes/salvarTipo'
import '../css/pecadosVirtudes.scss'

interface AbaJornada {
  id: TipoJornada
  rotulo: string
  icone: string
}

interface ItemHistorico {
  tipo: TipoJornada
  id: number
  tipoId: number
  nomeTipo: string
  icone: string
  descricao: string | null
  dataTexto: string
  dataHora: string
  edicao: RegistroEmEdicao
}

type AlvoExclusao =
  | { tipo: 'registro'; jornada: TipoJornada; id: number }
  | { tipo: 'tipo'; jornada: TipoJornada; id: number }

interface ConfirmacaoExclusao {
  titulo: string
  mensagem: string
  rotuloConfirmar: string
  alvo: AlvoExclusao
}

const LIMITE_HISTORICO = 5
const ABAS: AbaJornada[] = [
  { id: 'pecado', rotulo: 'Pecados', icone: 'psychology' },
  { id: 'virtude', rotulo: 'Virtudes', icone: 'spa' }
]

const $q = useQuasar()

const carregando = ref(true)
const erroCarregamento = ref('')
const dados = ref<DadosJornada | null>(null)
const referencia = ref(new Date())

const abaAtiva = ref<TipoJornada>('pecado')
const filtroTipoId = ref(0)
const mostrarTodos = ref(false)

const modalTipoAberto = ref(false)
const tipoJornadaModalTipo = ref<TipoJornada>('pecado')
const tipoEmEdicao = ref<TipoPecadoVirtude | null>(null)
const salvandoTipo = ref(false)

const modalRegistroAberto = ref(false)
const tipoInicialRegistro = ref<TipoJornada>('pecado')
const tipoIdInicialRegistro = ref<number | null>(null)
const registroEmEdicao = ref<RegistroEmEdicao | null>(null)
const salvandoRegistro = ref(false)

const modalConfirmacaoAberto = ref(false)
const confirmacao = ref<ConfirmacaoExclusao | null>(null)
const executandoExclusao = ref(false)

const tiposPecado = computed(() => dados.value?.pecado_tipos ?? [])
const tiposVirtude = computed(() => dados.value?.virtude_tipos ?? [])
const registrosPecado = computed(() => dados.value?.pecado_registros ?? [])
const registrosVirtude = computed(() => dados.value?.virtude_registros ?? [])

const tiposAtivos = computed(() =>
  abaAtiva.value === 'pecado' ? tiposPecado.value : tiposVirtude.value
)

const mapaTiposAtivos = computed(
  () => new Map(tiposAtivos.value.map(tipo => [tipo.id, tipo]))
)

const prefixoMesReferencia = computed(
  () =>
    `${referencia.value.getFullYear()}-${String(referencia.value.getMonth() + 1).padStart(2, '0')}-`
)

const registrosPecadoNoMes = computed(() =>
  registrosPecado.value.filter(registro =>
    estaNoMes(new Date(registro.ocorrido_em), referencia.value)
  )
)

const registrosVirtudeNoMes = computed(() =>
  registrosVirtude.value.filter(registro =>
    registro.data_inicio.startsWith(prefixoMesReferencia.value)
  )
)

const pecadosMes = computed(() => registrosPecadoNoMes.value.length)
const virtudesMes = computed(() => registrosVirtudeNoMes.value.length)
const totalMes = computed(() => pecadosMes.value + virtudesMes.value)
const totalTipos = computed(() => tiposAtivos.value.length)

const mesReferencia = computed(() => descreverPeriodo(referencia.value))

const rotuloBarra = computed(() => {
  if (totalMes.value === 0) return 'Nenhum registro neste mês'

  return `${pecadosMes.value} ${
    pecadosMes.value === 1 ? 'registro' : 'registros'
  } de pecado e ${virtudesMes.value} ${
    virtudesMes.value === 1 ? 'registro' : 'registros'
  } de virtude neste mês`
})

const mensagemResumo = computed(() => {
  if (totalMes.value === 0) {
    return 'Um novo ciclo começa em silêncio. Registre o primeiro passo quando quiser.'
  }

  if (pecadosMes.value === 0) {
    return 'Nenhum pecado registrado neste mês. Siga cultivando o que faz bem.'
  }

  if (virtudesMes.value === 0) {
    return 'Há quedas anotadas e espaço para recomeçar. Que tal registrar uma prática hoje?'
  }

  return 'Há espaço para quedas e recomeços. Siga com gentileza e constância.'
})

const contagemMensalPorTipo = computed(() => {
  const contagem: Record<number, number> = {}

  if (abaAtiva.value === 'pecado') {
    for (const registro of registrosPecadoNoMes.value) {
      contagem[registro.pecado_tipo_id] =
        (contagem[registro.pecado_tipo_id] ?? 0) + 1
    }
  } else {
    for (const registro of registrosVirtudeNoMes.value) {
      contagem[registro.virtude_tipo_id] =
        (contagem[registro.virtude_tipo_id] ?? 0) + 1
    }
  }

  return contagem
})

const tituloTipos = computed(() =>
  abaAtiva.value === 'pecado' ? 'Seus pecados' : 'Suas virtudes'
)

const sobretituloTipos = computed(() =>
  abaAtiva.value === 'pecado' ? 'Olhar para dentro' : 'Cultivar o bem'
)

const historicoCompleto = computed<ItemHistorico[]>(() => {
  const hoje = referencia.value
  const mapa = mapaTiposAtivos.value

  if (abaAtiva.value === 'pecado') {
    return registrosPecado.value
      .filter(
        registro =>
          filtroTipoId.value === 0 ||
          registro.pecado_tipo_id === filtroTipoId.value
      )
      .slice()
      .sort(
        (a, b) =>
          new Date(b.ocorrido_em).getTime() -
            new Date(a.ocorrido_em).getTime() || b.id - a.id
      )
      .map(registro => {
        const data = new Date(registro.ocorrido_em)
        const tipo = mapa.get(registro.pecado_tipo_id)
        const nomeTipo = tipo?.nome ?? 'Tipo removido'

        return {
          tipo: 'pecado',
          id: registro.id,
          tipoId: registro.pecado_tipo_id,
          nomeTipo,
          icone: tipo ? iconeDoTipo(tipo.nome, 'pecado') : 'flag',
          descricao: registro.descricao,
          dataTexto: `${rotuloDiaRelativo(data, hoje)} · ${formatarHoraLocal(data)}`,
          dataHora: registro.ocorrido_em,
          edicao: { tipo: 'pecado', registro }
        }
      })
  }

  return registrosVirtude.value
    .filter(
      registro =>
        filtroTipoId.value === 0 ||
        registro.virtude_tipo_id === filtroTipoId.value
    )
    .slice()
    .sort((a, b) => b.data_inicio.localeCompare(a.data_inicio) || b.id - a.id)
    .map(registro => {
      const tipo = mapa.get(registro.virtude_tipo_id)
      const nomeTipo = tipo?.nome ?? 'Tipo removido'
      const data = new Date(`${registro.data_inicio}T12:00:00`)
      const comecaHoje = registro.data_inicio === formatarDataLocal(hoje)

      return {
        tipo: 'virtude',
        id: registro.id,
        tipoId: registro.virtude_tipo_id,
        nomeTipo,
        icone: tipo ? iconeDoTipo(tipo.nome, 'virtude') : 'star',
        descricao: registro.descricao,
        dataTexto: comecaHoje
          ? 'Início hoje'
          : `Início em ${formatarDataCurta(data, hoje)}`,
        dataHora: registro.data_inicio,
        edicao: { tipo: 'virtude', registro }
      }
    })
})

const historicoVisivel = computed(() =>
  mostrarTodos.value
    ? historicoCompleto.value
    : historicoCompleto.value.slice(0, LIMITE_HISTORICO)
)

const nomeFiltroAtivo = computed(() => {
  if (!filtroTipoId.value) return ''

  return (
    tiposAtivos.value.find(tipo => tipo.id === filtroTipoId.value)?.nome ??
    'este tipo'
  )
})

watch(abaAtiva, () => {
  filtroTipoId.value = 0
  mostrarTodos.value = false
})

watch(filtroTipoId, () => {
  mostrarTodos.value = false
})

watch(tiposAtivos, tipos => {
  if (
    filtroTipoId.value !== 0 &&
    !tipos.some(tipo => tipo.id === filtroTipoId.value)
  ) {
    filtroTipoId.value = 0
  }
})

onMounted(() => {
  carregarDadosIniciais()
})

function mensagemDoErro(erro: unknown): string {
  if (erro instanceof Error && erro.message) return erro.message
  return 'Ocorreu um erro inesperado. Tente novamente.'
}

function notificar(tipo: 'success' | 'error' | 'info', mensagem: string) {
  const cor =
    tipo === 'error' ? '#8f2f22' : tipo === 'info' ? '#3f4a43' : '#1d523d'
  const icone =
    tipo === 'error'
      ? 'error_outline'
      : tipo === 'info'
        ? 'info'
        : 'check_circle'

  $q.notify({
    message: mensagem,
    color: cor,
    textColor: 'white',
    icon: icone,
    position: 'top',
    timeout: tipo === 'error' ? 4200 : 2400,
    classes: 'pv-notificacao'
  })
}

async function carregarDadosIniciais() {
  carregando.value = true
  erroCarregamento.value = ''

  try {
    dados.value = await getDados()
    referencia.value = new Date()
  } catch (erro) {
    dados.value = null
    erroCarregamento.value = mensagemDoErro(erro)
  } finally {
    carregando.value = false
  }
}

function contagemDaAba(tipo: TipoJornada): number {
  return tipo === 'pecado' ? pecadosMes.value : virtudesMes.value
}

function selecionarAba(tipo: TipoJornada, focar = false) {
  abaAtiva.value = tipo

  if (focar) {
    nextTick(() => {
      document.getElementById(`pv-aba-${tipo}`)?.focus()
    })
  }
}

function moverAba(direcao: 1 | -1) {
  const indiceAtual = ABAS.findIndex(aba => aba.id === abaAtiva.value)
  const proxima = ABAS[(indiceAtual + direcao + ABAS.length) % ABAS.length]

  if (proxima) selecionarAba(proxima.id, true)
}

function abrirModalTipo(tipo: TipoJornada = abaAtiva.value) {
  tipoJornadaModalTipo.value = tipo
  tipoEmEdicao.value = null
  modalTipoAberto.value = true
}

function abrirEdicaoTipo(tipo: TipoPecadoVirtude) {
  tipoJornadaModalTipo.value = abaAtiva.value
  tipoEmEdicao.value = tipo
  modalTipoAberto.value = true
}

async function salvarTipoFormulario(entrada: DadosTipoJornada) {
  const estado = dados.value
  if (!estado) return

  salvandoTipo.value = true

  try {
    if (tipoEmEdicao.value) {
      const atualizado = await editarTipo(
        tipoJornadaModalTipo.value,
        tipoEmEdicao.value.id,
        entrada
      )
      const lista =
        tipoJornadaModalTipo.value === 'pecado'
          ? estado.pecado_tipos
          : estado.virtude_tipos
      const indice = lista.findIndex(tipo => tipo.id === atualizado.id)

      if (indice >= 0) lista[indice] = atualizado
      notificar('success', 'Tipo atualizado.')
    } else {
      const criado = await salvarTipo(tipoJornadaModalTipo.value, entrada)

      if (tipoJornadaModalTipo.value === 'pecado') {
        estado.pecado_tipos.push(criado)
        notificar('success', 'Novo pecado criado.')
      } else {
        estado.virtude_tipos.push(criado)
        notificar('success', 'Nova virtude criada.')
      }
    }

    modalTipoAberto.value = false
    tipoEmEdicao.value = null
  } catch (erro) {
    notificar('error', mensagemDoErro(erro))
  } finally {
    salvandoTipo.value = false
  }
}

function abrirNovoRegistro(tipoId?: number) {
  const estado = dados.value
  if (!estado) return

  const tipo = abaAtiva.value
  const lista = tipo === 'pecado' ? estado.pecado_tipos : estado.virtude_tipos

  if (!lista.length) {
    notificar(
      'info',
      tipo === 'pecado'
        ? 'Crie um tipo de pecado antes de fazer um registro.'
        : 'Crie uma virtude antes de registrar uma prática.'
    )
    abrirModalTipo(tipo)
    return
  }

  tipoInicialRegistro.value = tipo
  tipoIdInicialRegistro.value = tipoId ?? null
  registroEmEdicao.value = null
  modalRegistroAberto.value = true
}

function abrirEdicaoRegistro(item: ItemHistorico) {
  registroEmEdicao.value = item.edicao
  tipoInicialRegistro.value = item.tipo
  tipoIdInicialRegistro.value = item.tipoId
  modalRegistroAberto.value = true
}

async function salvarRegistroFormulario(entrada: DadosRegistroJornada) {
  const estado = dados.value
  if (!estado) return

  salvandoRegistro.value = true

  try {
    const edicao = registroEmEdicao.value

    if (edicao) {
      const tipo = edicao.tipo
      const atualizado = await editarRegistro(tipo, edicao.registro.id, entrada)

      if (tipo === 'pecado') {
        const indice = estado.pecado_registros.findIndex(
          registro => registro.id === atualizado.id
        )
        if (indice >= 0) {
          estado.pecado_registros[indice] = atualizado as RegistroPecado
        }
      } else {
        const indice = estado.virtude_registros.findIndex(
          registro => registro.id === atualizado.id
        )
        if (indice >= 0) {
          estado.virtude_registros[indice] = atualizado as RegistroVirtude
        }
      }

      notificar('success', 'Registro atualizado.')
    } else {
      const criado = await criarRegistro(entrada)

      if (entrada.tipo === 'pecado') {
        estado.pecado_registros.push(criado as RegistroPecado)
        notificar('success', 'Pecado registrado com honestidade.')
      } else {
        estado.virtude_registros.push(criado as RegistroVirtude)
        notificar('success', 'Prática registrada. Que ela cresça!')
      }
    }

    modalRegistroAberto.value = false
    registroEmEdicao.value = null
  } catch (erro) {
    notificar('error', mensagemDoErro(erro))
  } finally {
    salvandoRegistro.value = false
  }
}

function pedirExclusaoRegistro(item: ItemHistorico) {
  const objeto =
    item.tipo === 'pecado'
      ? `O registro de ${item.nomeTipo}`
      : `A prática de ${item.nomeTipo}`
  const participio = item.tipo === 'pecado' ? 'removido' : 'removida'

  confirmacao.value = {
    titulo:
      item.tipo === 'pecado'
        ? 'Excluir este registro?'
        : 'Excluir esta prática?',
    mensagem: `${objeto} será ${participio} permanentemente. Essa ação não pode ser desfeita.`,
    rotuloConfirmar: 'Excluir registro',
    alvo: { tipo: 'registro', jornada: item.tipo, id: item.id }
  }
  modalConfirmacaoAberto.value = true
}

function pedirExclusaoTipo(tipo: TipoPecadoVirtude) {
  const estado = dados.value
  if (!estado) return

  const jornada = abaAtiva.value
  const quantidade =
    jornada === 'pecado'
      ? estado.pecado_registros.filter(
          registro => registro.pecado_tipo_id === tipo.id
        ).length
      : estado.virtude_registros.filter(
          registro => registro.virtude_tipo_id === tipo.id
        ).length

  let mensagem = `O tipo “${tipo.nome}” será excluído. Essa ação não pode ser desfeita.`

  if (quantidade === 1) {
    mensagem = `O tipo “${tipo.nome}” será excluído e 1 registro existente também será removido. Essa ação não pode ser desfeita.`
  } else if (quantidade > 1) {
    mensagem = `O tipo “${tipo.nome}” será excluído e ${quantidade} registros existentes também serão removidos. Essa ação não pode ser desfeita.`
  }

  confirmacao.value = {
    titulo: `Excluir “${tipo.nome}”?`,
    mensagem,
    rotuloConfirmar: 'Excluir tipo',
    alvo: { tipo: 'tipo', jornada, id: tipo.id }
  }
  modalConfirmacaoAberto.value = true
}

async function confirmarExclusao() {
  const estado = dados.value
  const confirmacaoAtual = confirmacao.value
  if (!estado || !confirmacaoAtual) return

  const alvo = confirmacaoAtual.alvo
  executandoExclusao.value = true

  try {
    if (alvo.tipo === 'registro') {
      await apagarRegistro(alvo.jornada, alvo.id)

      if (alvo.jornada === 'pecado') {
        estado.pecado_registros = estado.pecado_registros.filter(
          registro => registro.id !== alvo.id
        )
      } else {
        estado.virtude_registros = estado.virtude_registros.filter(
          registro => registro.id !== alvo.id
        )
      }

      notificar('success', 'Registro excluído.')
    } else {
      await apagarTipo(alvo.jornada, alvo.id)

      if (alvo.jornada === 'pecado') {
        estado.pecado_tipos = estado.pecado_tipos.filter(
          tipo => tipo.id !== alvo.id
        )
        estado.pecado_registros = estado.pecado_registros.filter(
          registro => registro.pecado_tipo_id !== alvo.id
        )
      } else {
        estado.virtude_tipos = estado.virtude_tipos.filter(
          tipo => tipo.id !== alvo.id
        )
        estado.virtude_registros = estado.virtude_registros.filter(
          registro => registro.virtude_tipo_id !== alvo.id
        )
      }

      if (filtroTipoId.value === alvo.id) filtroTipoId.value = 0
      notificar('success', 'Tipo excluído.')
    }

    modalConfirmacaoAberto.value = false
    confirmacao.value = null
  } catch (erro) {
    notificar('error', mensagemDoErro(erro))
  } finally {
    executandoExclusao.value = false
  }
}

function abrirTipoAPartirDoRegistro(tipo: TipoJornada) {
  modalRegistroAberto.value = false
  registroEmEdicao.value = null

  if (abaAtiva.value !== tipo) {
    abaAtiva.value = tipo
  }

  window.setTimeout(() => abrirModalTipo(tipo), 220)
}
</script>
