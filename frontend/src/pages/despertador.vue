<template>
  <q-page padding>
    <div class="text-h5 text-weight-bold text-green-10 q-mb-md">
      Despertador
    </div>
    <calendario v-model="dataSelecionada" class="q-mb-xl" />

    <BotaoFlutuante @click="abrirModalDespertador" />

    <q-dialog v-model="modalDespertador">
      <q-card style="width: 420px; max-width: 95vw; border-radius: 16px">
        <q-card-section>
          <div class="text-h6 text-weight-bold text-green-10">
            Novo despertador
          </div>
          <div class="text-caption text-grey-7">
            Configure seu horário e suas preferências.
          </div>
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="despertador.titulo" label="Título" outlined dense placeholder="Ex: Acordar para academia" />

          <q-input v-model="despertador.horario" label="Horário" type="time" outlined dense />

          <div>
            <div class="text-subtitle2 q-mb-sm">Dias da semana</div>

            <q-option-group v-model="despertador.id_dias_semana" :options="diasSemana" type="checkbox" inline
              color="green" />
          </div>

          <q-separator />

          <q-toggle v-model="despertador.ativo" label="Despertador ativo" color="green" />

          <q-toggle v-model="despertador.vibrar" label="Vibrar ao despertar" color="green" />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />

          <q-btn unelevated label="Salvar" color="green" @click="salvarDespertador" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import BotaoFlutuante from '../components/botaoFlutuante.vue'
import { DiaSemanaLista } from '../enum/enumDiasSemana'
import calendario from '../components/calendario.vue'
import { DespertadorInterface } from '../interface/despertadorInterface'

const dataSelecionada = ref('')
const modalDespertador = ref(false)

const diasSemana = DiaSemanaLista.map(item => ({
  label: item.descricao,
  value: item.codigo
}))

const despertador = ref({
  titulo: '',
  horario: '07:00',
  ativo: true,
  id_dias_semana: [] as number[],
  vibrar: true
})

function abrirModalDespertador() {
  modalDespertador.value = true
}

function salvarDespertador() {
  console.log(despertador.value)
  modalDespertador.value = false
}
</script>
