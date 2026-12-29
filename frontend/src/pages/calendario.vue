<template>
  <q-page padding>
    <div class="text-h5 text-weight-bold text-green-10 q-mb-md">Calendario</div>

    <calendario v-model="dataSelecionada" />
    <BotaoFlutuante @click="" />
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import calendario from '../components/calendario.vue'
import BotaoFlutuante from '../components/BotaoFlutuante.vue'

const dataSelecionada = ref('')
</script>
