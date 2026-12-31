<template>
  <q-page class="pv-pagina pv-tema-virtude">
    <div class="pv-conteudo">
      <header class="pv-cabecalho">
        <div class="pv-cabecalho__texto">
          <p class="pv-eyebrow">Tudo no mesmo lugar</p>
          <h1 class="pv-titulo">Calendario</h1>
          <p class="pv-subtitulo">Acompanhe tudo que aconteceu</p>
        </div>
      </header>

      <calendario v-model="dataSelecionada" class="q-mb-lg" />

    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import calendario from '../components/calendario.vue'
import "../css/style.scss"

const dataSelecionada = ref('')
</script>
