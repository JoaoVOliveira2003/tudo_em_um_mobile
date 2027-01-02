<template>
  <div class="calendario q-mb-s">
    <div class="calendario__cabecalho">
      <q-btn round flat icon="chevron_left" class="calendario__navegacao" @click="alterarMes(-1)" />

      <div class="calendario__periodo">
        <span class="calendario__mes">{{ nomeMes }}</span>
        <span class="calendario__ano">{{ ano }}</span>
      </div>

      <q-btn round flat icon="chevron_right" class="calendario__navegacao" @click="alterarMes(1)" />
    </div>

    <div class="calendario__dias-semana">
      <div v-for="(dia, indice) in diasSemana" :key="indice" class="calendario__dia-semana">
        {{ dia }}
      </div>
    </div>

    <div class="calendario__grade">
      <div v-for="(dia, indice) in diasMes" :key="indice" class="calendario__celula">
        <button v-if="dia" class="calendario__dia" :class="{
          'calendario__dia--selecionado': dia.data === dataSelecionada,
          'calendario__dia--hoje': dia.data === formatarData(hoje)
        }" @click="selecionarDia(dia.data)">
          {{ dia.numero }}

          <div v-if="eventosDoDia(dia.data).length" class="calendario__marcacoes">
            <span v-for="evento in eventosDoDia(dia.data).slice(0, 3)"
              :key="`${evento.categoria}-${evento.id}-${evento.data}`" class="calendario__marcacao"
              :style="{ backgroundColor: evento.cor }" />
          </div>
        </button>
      </div>
    </div>
  </div>

  <q-dialog v-model="modalEventos">
    <q-card class="calendario__modal">
      <q-card-section>
        <div class="row items-center justify-between">
          <div>
            <div class="text-h6">Eventos do dia</div>

            <div class="text-caption text-grey">
              {{ dataModalFormatada }}
            </div>
          </div>

          <q-btn flat round dense icon="close" v-close-popup />
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <div v-if="eventosSelecionados.length" class="column q-gutter-sm">
          <div v-for="evento in eventosSelecionados" :key="`${evento.categoria}-${evento.id}-${evento.data}`"
            class="calendario__evento">
            <div class="calendario__evento-cor" :style="{ backgroundColor: evento.cor }" />

            <div class="col">
              <div class="text-weight-bold">
                {{ evento.titulo }}
              </div>

              <div v-if="horarioEvento(evento)" class="text-caption text-grey">
                <q-icon name="schedule" size="14px" />
                {{ horarioEvento(evento) }}
              </div>

              <div v-if="evento.descricao" class="text-caption">
                {{ evento.descricao }}
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-center text-grey q-pa-md">
          <q-icon name="event_busy" size="32px" />
          <div class="q-mt-sm">Nenhum evento neste dia.</div>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import '../css/calendario.scss'
import { CalendarioEventoInterface } from '@/interface/calendarioEventoInterface'
import { formatarData } from '@/utils/funcoes'

interface Props {
  modelValue?: string
  eventos?: CalendarioEventoInterface[]
}

const props = withDefaults(defineProps<Props>(), {
  eventos: () => []
})

const emit = defineEmits<{
  'update:modelValue': [valor: string]
}>()

const hoje = new Date()

const dataSelecionada = computed(() =>
  props.modelValue || formatarData(hoje)
)

const dataAtual = ref(
  new Date(hoje.getFullYear(), hoje.getMonth(), 1)
)

const ano = computed(() => dataAtual.value.getFullYear())
const mes = computed(() => dataAtual.value.getMonth())

const diasSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

const nomeMes = computed(() =>
  dataAtual.value.toLocaleDateString('pt-BR', {
    month: 'long'
  })
)

const diasMes = computed(() => {
  const primeiroDia = new Date(
    ano.value,
    mes.value,
    1
  ).getDay()

  const totalDias = new Date(
    ano.value,
    mes.value + 1,
    0
  ).getDate()

  return [
    ...Array(primeiroDia).fill(null),

    ...Array.from({ length: totalDias }, (_, indice) => {
      const data = new Date(
        ano.value,
        mes.value,
        indice + 1
      )

      return {
        numero: indice + 1,
        data: formatarData(data)
      }
    })
  ]
})

const modalEventos = ref(false)
const dataModal = ref('')

const eventosSelecionados = computed(() =>
  dataModal.value ? eventosDoDia(dataModal.value) : []
)

const dataModalFormatada = computed(() => {
  if (!dataModal.value) return ''

  return new Date(`${dataModal.value}T12:00:00`)
    .toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
})

function eventosDoDia(data: string) {
  const diaSemana = new Date(`${data}T12:00:00`).getDay() + 1

  return props.eventos.filter(evento => {
    if (evento.data) {
      const dataEvento = evento.data.includes('T')
        ? formatarData(new Date(evento.data))
        : evento.data

      if (dataEvento === data) return true
    }

    return evento.diasSemana?.includes(diaSemana) ?? false
  })
}

function horarioEvento(evento: CalendarioEventoInterface) {
  if (evento.horario) return evento.horario

  if (!evento.data?.includes('T')) return ''

  const data = new Date(evento.data)

  if (isNaN(data.getTime())) return ''

  return data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const selecionarDia = (data: string) => {
  emit('update:modelValue', data)

  dataModal.value = data
  modalEventos.value = true
}

const alterarMes = (quantidade: number) => {
  dataAtual.value = new Date(
    ano.value,
    mes.value + quantidade,
    1
  )
}
</script>
