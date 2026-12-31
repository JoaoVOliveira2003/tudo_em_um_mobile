<template>
  <div class="calendario">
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
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import '../css/calendario.scss'

interface Props {
  modelValue?: string
}

const props = defineProps<Props>()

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

const selecionarDia = (data: string) => {
  emit('update:modelValue', data)
}

const alterarMes = (quantidade: number) => {
  dataAtual.value = new Date(
    ano.value,
    mes.value + quantidade,
    1
  )
}

const formatarData = (data: Date): string => {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')

  return `${ano}-${mes}-${dia}`
}
</script>
