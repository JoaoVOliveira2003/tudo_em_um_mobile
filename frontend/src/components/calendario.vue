<template>
  <q-card flat bordered>
    <q-card-section>
      <div class="row items-center justify-between q-mb-md">
        <q-btn round flat icon="chevron_left" @click="alterarMes(-1)" />

        <div class="text-h6 text-capitalize">
          {{ nomeMes }}/{{ ano }}
        </div>

        <q-btn round flat icon="chevron_right" @click="alterarMes(1)" />
      </div>

      <div class="row">
        <div v-for="(dia, indice) in diasSemana" :key="indice" class="col text-center text-caption text-grey">
          {{ dia }}
        </div>
      </div>

      <div class="row">
        <div v-for="(dia, indice) in diasMes" :key="indice" class="col-1 flex flex-center q-py-xs">
          <q-btn v-if="dia"
            round
            flat dense :label="String(dia.numero)" :color="obterCor(dia.data)"
            :text-color="dia.data === dataSelecionada ? 'white' : undefined"
            :class="dia.data === dataSelecionada ? 'bg-primary' : ''" @click="selecionarDia(dia.data)" />
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  modelValue?: string
}

const props = defineProps<Props>()
const emit = defineEmits<{ 'update:modelValue': [valor: string] }>()
const hoje = new Date()
const dataSelecionada = computed(() => props.modelValue || formatarData(hoje))
const dataAtual = ref(new Date(hoje.getFullYear(), hoje.getMonth(), 1))
const ano = computed(() => dataAtual.value.getFullYear())
const mes = computed(() => dataAtual.value.getMonth())
const diasSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const nomeMes = computed(() => dataAtual.value.toLocaleDateString('pt-BR', { month: 'long' }))
const diasMes = computed(() => {
  const primeiroDia = new Date(ano.value, mes.value, 1).getDay()

  const totalDias = new Date(ano.value, mes.value + 1, 0).getDate()

  return [
    ...Array(primeiroDia).fill(null),
    ...Array.from({ length: totalDias }, (_, indice) => {
      const data = new Date(ano.value, mes.value, indice + 1)
      return { numero: indice + 1, data: formatarData(data) }
    })
  ]
})
const selecionarDia = (data: string) => { emit('update:modelValue', data) }
const obterCor = (data: string) => {
  if (data === dataSelecionada.value) { return 'white' }
  if (data === formatarData(hoje)) { return 'primary' }
  return 'grey-8'
}
const alterarMes = (quantidade: number) => {
  dataAtual.value = new Date(ano.value, mes.value + quantidade, 1)
}

const formatarData = (data: Date): string => {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')

  return `${ano}-${mes}-${dia}`
}
</script>
