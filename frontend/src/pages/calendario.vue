<template>
  <br><br>
  <calendario v-model="dataSelecionada" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import calendario from '../components/calendario.vue'

const dataSelecionada = ref('')
</script>
