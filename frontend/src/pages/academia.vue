<template>
  {{  dados }}
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getDadosTelaInicial } from '../../services/academiaTreinoDia/getDadosTelaInicial'

const dados = ref(null)

onMounted(async () => {
  try {
    dados.value = await getDadosTelaInicial()
  } catch (error) {
    console.error('Erro ao carregar tela inicial:', error)
  }
})
</script>
