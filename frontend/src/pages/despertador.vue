<template>
  <q-page padding>
    <div class="text-h5 text-weight-bold text-green-10 q-mb-md">
      Despertador
    </div>

    <calendario v-model="dataSelecionada" class="q-mb-xl" />

    <div v-if="listaDespertador.length" class="q-gutter-sm">
      <q-card v-for="item in listaDespertador" :key="item.id" flat bordered class="q-pa-md">
        <div class="row items-center justify-between">
          <div>
            <div class="text-subtitle1 text-weight-bold">
              {{ item.titulo }}
            </div>

            <div class="text-h5 text-green-10">
              {{ item.horario }}
            </div>

            <div class="text-caption text-grey-7">
              {{ formatarDias(item.id_dias_semana) }}
            </div>
          </div>

          <div class="row items-center">
            <q-toggle v-model="item.ativo" color="green" @update:model-value="editarDespertador(item)" />

            <q-btn flat round icon="edit" color="primary" @click="abrirModalDespertador(item)" />

            <q-btn flat round icon="delete" color="negative" @click="apagarDespertador(item.id)" />
          </div>
        </div>

        <div class="text-caption text-grey-7 q-mt-sm">
          <q-icon name="vibration" />
          {{ item.vibrar ? 'Vibração ativada' : 'Vibração desativada' }}
        </div>
      </q-card>
    </div>

    <div v-else class="text-center text-grey-7 q-pa-lg">
      Nenhum despertador cadastrado.
    </div>

    <BotaoFlutuante @click="abrirModalDespertador()" />

    <!-- Modal de cadastro e edição -->
    <q-dialog v-model="modalDespertador">
      <q-card style="width: 420px; max-width: 95vw; border-radius: 16px">
        <q-card-section>
          <div class="text-h6 text-weight-bold text-green-10">
            {{ despertador.id ? 'Editar despertador' : 'Novo despertador' }}
          </div>

          <div class="text-caption text-grey-7">
            Configure seu horário e suas preferências.
          </div>
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="despertador.titulo" label="Título" outlined dense placeholder="Ex: Acordar para academia"
            :rules="[val => !!val?.trim() || 'Informe um título']" lazy-rules />

          <q-input v-model="despertador.horario" label="Horário" type="time" outlined dense
            :rules="[val => !!val || 'Informe um horário']" lazy-rules />

          <div>
            <div class="text-subtitle2 q-mb-sm">
              Dias da semana *
            </div>

            <q-option-group v-model="despertador.id_dias_semana" :options="diasSemana" type="checkbox" inline
              color="green" />

            <div v-if="despertador.id_dias_semana.length === 0" class="text-negative text-caption q-mt-xs">
              Selecione pelo menos um dia.
            </div>
          </div>

          <q-separator />

          <q-toggle v-model="despertador.ativo" label="Despertador ativo" color="green" />

          <q-toggle v-model="despertador.vibrar" label="Vibrar ao despertar" color="green" />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />

          <q-btn unelevated :label="despertador.id ? 'Atualizar' : 'Salvar'" color="green" @click="salvarDespertador" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modal de confirmação de exclusão -->
    <q-dialog v-model="modalConfirmacao">
      <q-card style="width: 350px; max-width: 90vw; border-radius: 16px">
        <q-card-section>
          <div class="row items-center q-gutter-sm">
            <q-icon name="warning" color="negative" size="sm" />

            <div class="text-h6 text-weight-bold">
              Excluir despertador?
            </div>
          </div>

          <div class="text-body2 text-grey-7 q-mt-sm">
            Tem certeza que deseja excluir este despertador?
            Essa ação não poderá ser desfeita.
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />

          <q-btn unelevated label="Sim, excluir" color="negative" @click="confirmarExclusao" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'

import BotaoFlutuante from '../components/BotaoFlutuante.vue'
import calendario from '../components/calendario.vue'

import { DiaSemanaLista } from '../enum/enumDiasSemana'
import { despertadorInterface } from '../interface/despertadorInterface'

import { apagar } from '../../services/despertador/apagar'
import { editar } from '../../services/despertador/editar'
import { getDados } from '../../services/despertador/getDados'
import { salvar } from '../../services/despertador/salvar'

const dataSelecionada = ref('')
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
