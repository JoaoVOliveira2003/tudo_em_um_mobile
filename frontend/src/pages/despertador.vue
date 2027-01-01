<template>
  <q-page class="pv-pagina pv-tema-virtude">
    <div class="pv-conteudo">
      <header class="pv-cabecalho">
        <div class="pv-cabecalho__texto">
          <p class="pv-eyebrow">Bora começar bem o dia!</p>
          <h1 class="pv-titulo">Despertador</h1>
          <p class="pv-subtitulo">Organize seus horários e sua rotina.</p>
        </div>
        <q-btn unelevated no-caps icon="add" label="Nova meta" class="pv-btn-primario pv-botao-cabecalho"
          @click="abrirModalDespertador()" />
      </header>

      <calendario v-model="dataSelecionada" :eventos="eventosCalendario" class="q-mb-xl" />

      <div v-if="listaDespertador.length" class="pv-despertadores">
        <q-card v-for="item in listaDespertador" :key="item.id" flat bordered class="pv-despertador-card">
          <q-card-section>
            <div class="row items-center justify-between no-wrap">
              <div class="col">
                <div class="pv-despertador-titulo">
                  {{ item.titulo }}
                </div>

                <div class="pv-despertador-horario">
                  {{ item.horario }}
                </div>

                <div class="pv-despertador-dias">
                  <q-icon name="calendar_today" size="14px" />
                  {{ formatarDias(item.id_dias_semana) }}
                </div>
              </div>

              <div class="row items-center no-wrap">
                <q-toggle v-model="item.ativo" color="green-8" @update:model-value="editarDespertador(item)" />

                <q-btn flat round dense icon="edit" class="pv-acao-editar" @click="abrirModalDespertador(item)" />

                <q-btn flat round dense icon="delete" class="pv-acao-excluir" @click="apagarDespertador(item.id)" />
              </div>
            </div>

            <q-separator class="pv-despertador-separador q-my-md" />

            <div class="pv-despertador-vibracao">
              <q-icon :name="item.vibrar ? 'vibration' : 'notifications_off'" size="16px" />

              {{ item.vibrar ? 'Vibração ativada' : 'Vibração desativada' }}

              <q-badge :color="item.ativo ? 'green-8' : 'grey-6'" class="q-ml-auto" rounded>
                {{ item.ativo ? 'Ativo' : 'Inativo' }}
              </q-badge>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div v-else class="pv-despertador-vazio">
        <q-icon name="alarm" size="42px" />
        <div class="pv-despertador-vazio__titulo">
          Nenhum despertador cadastrado
        </div>
        <div class="pv-despertador-vazio__texto">
          Adicione um horário para organizar sua rotina.
        </div>
      </div>

      <BotaoFlutuante @click="abrirModalDespertador()" />

      <!-- Modal de cadastro e edição -->
      <q-dialog v-model="modalDespertador">
        <q-card class="pv-modal">
          <q-card-section class="pv-modal__cabecalho">
            <div class="pv-modal__titulo">
              {{ despertador.id ? 'Editar despertador' : 'Novo despertador' }}
            </div>

            <div class="pv-modal__subtitulo">
              Configure seu horário e suas preferências.
            </div>
          </q-card-section>

          <q-card-section class="q-gutter-md">
            <q-input v-model="despertador.titulo" label="Título" outlined dense placeholder="Ex: Acordar para academia"
              :rules="[val => !!val?.trim() || 'Informe um título']" lazy-rules class="pv-input" />

            <q-input v-model="despertador.horario" label="Horário" type="time" outlined dense
              :rules="[val => !!val || 'Informe um horário']" lazy-rules class="pv-input" />

            <div>
              <div class="pv-campo-titulo">
                Dias da semana *
              </div>

              <q-option-group v-model="despertador.id_dias_semana" :options="diasSemana" type="checkbox" inline
                color="green-8" class="pv-dias-semana" />

              <div v-if="despertador.id_dias_semana.length === 0" class="text-negative text-caption q-mt-xs">
                Selecione pelo menos um dia.
              </div>
            </div>

            <q-separator class="pv-despertador-separador" />

            <div class="pv-configuracoes">
              <q-toggle v-model="despertador.ativo" label="Despertador ativo" color="green-8" />

              <q-toggle v-model="despertador.vibrar" label="Vibrar ao despertar" color="green-8" />
            </div>
          </q-card-section>

          <q-card-actions align="right" class="pv-modal__acoes">
            <q-btn flat no-caps label="Cancelar" class="pv-botao-cancelar" v-close-popup />

            <q-btn unelevated no-caps :label="despertador.id ? 'Atualizar' : 'Salvar'" class="pv-botao-salvar"
              @click="salvarDespertador" />
          </q-card-actions>
        </q-card>
      </q-dialog>

      <!-- Modal de confirmação de exclusão -->
      <q-dialog v-model="modalConfirmacao">
        <q-card class="pv-modal pv-modal--confirmacao">
          <q-card-section>
            <div class="row items-center q-gutter-sm">
              <q-icon name="warning" color="negative" size="24px" />

              <div class="pv-modal__titulo">
                Excluir despertador?
              </div>
            </div>

            <div class="pv-modal__subtitulo q-mt-md">
              Tem certeza que deseja excluir este despertador?
              Essa ação não poderá ser desfeita.
            </div>
          </q-card-section>

          <q-card-actions align="right" class="pv-modal__acoes">
            <q-btn flat no-caps label="Cancelar" class="pv-botao-cancelar" v-close-popup />

            <q-btn unelevated no-caps label="Sim, excluir" color="negative" @click="confirmarExclusao" />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
    <q-btn unelevated icon="add" class="pv-fab" aria-label="Nova meta" @click="abrirModalDespertador()" />
  </q-page>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'

import calendario from '../components/calendario.vue'

import { DiaSemanaLista } from '../enum/enumDiasSemana'
import { despertadorInterface } from '../interface/despertadorInterface'

import { apagar } from '../../services/despertador/apagar'
import { editar } from '../../services/despertador/editar'
import { getDados } from '../../services/despertador/getDados'
import { salvar } from '../../services/despertador/salvar'
import { formatarData } from '@/utils/funcoes'
import { EnumCategoriaCalendario, CategoriaCalendarioLista } from '@/enum/EnumCategoriaCalendario'

import "../css/despertador.scss"
import "../css/style.scss"

const dataSelecionada = ref(formatarData(new Date()))
const modalDespertador = ref(false)
const modalConfirmacao = ref(false)

const idDespertadorExcluir = ref<number>()

const listaDespertador = ref<despertadorInterface[]>([])

const diasSemana = DiaSemanaLista.map(item => ({
  label: item.descricao,
  value: item.codigo
}))

const despertador = ref<despertadorInterface>({
  titulo: '',
  horario: '07:00',
  ativo: true,
  id_dias_semana: [],
  vibrar: true
})

const eventosCalendario = computed(() =>
  listaDespertador.value
    .filter(item => item.ativo)
    .map(item => {
      const categoria = CategoriaCalendarioLista.find(
        categoria => categoria.codigo === EnumCategoriaCalendario.despertador
      )!

      return {
        id: item.id!,
        categoria: categoria.codigo,
        titulo: item.titulo,
        horario: item.horario,
        diasSemana: typeof item.id_dias_semana === 'string'
          ? item.id_dias_semana.split(',').map(Number)
          : item.id_dias_semana,
        cor: categoria.cor
      }
    })
)

onMounted(() => {
  listarDespertadores()
})

function limparFormulario() {
  despertador.value = {
    titulo: '',
    horario: '07:00',
    ativo: true,
    id_dias_semana: [],
    vibrar: true
  }
}

async function listarDespertadores() {
  listaDespertador.value = await getDados()
}

function abrirModalDespertador(item?: despertadorInterface) {
  if (item) {
    despertador.value = {
      ...item,
      id_dias_semana: typeof item.id_dias_semana === 'string'
        ? item.id_dias_semana.split(',').map(Number)
        : [...item.id_dias_semana]
    }
  } else {
    limparFormulario()
  }

  modalDespertador.value = true
}

async function salvarDespertador() {
  if (!despertador.value.titulo.trim()) return
  if (!despertador.value.horario) return
  if (!despertador.value.id_dias_semana.length) return

  const dados = {
    ...despertador.value,
    id_dias_semana: Array.isArray(despertador.value.id_dias_semana)
      ? despertador.value.id_dias_semana.join(',')
      : despertador.value.id_dias_semana
  } as unknown as despertadorInterface

  if (despertador.value.id) {
    await editar(dados)
  } else {
    await salvar(dados)
  }

  modalDespertador.value = false
  limparFormulario()

  await listarDespertadores()
}

async function editarDespertador(item: despertadorInterface) {
  await editar(item)
}

function apagarDespertador(id?: number) {
  if (!id) return

  idDespertadorExcluir.value = id
  modalConfirmacao.value = true
}

async function confirmarExclusao() {
  if (!idDespertadorExcluir.value) return

  await apagar(idDespertadorExcluir.value)

  modalConfirmacao.value = false
  idDespertadorExcluir.value = undefined

  await listarDespertadores()
}

function formatarDias(dias: number[] | string) {
  const listaDias = typeof dias === 'string'
    ? dias.split(',').map(Number)
    : dias

  return DiaSemanaLista
    .filter(item => listaDias.includes(item.codigo))
    .map(item => item.descricao)
    .join(', ')
}
</script>
