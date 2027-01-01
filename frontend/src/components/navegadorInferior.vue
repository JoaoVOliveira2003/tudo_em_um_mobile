<template>
  <q-footer class="menu-inferior">
    <q-tabs v-model="abaAtual" indicator-color="transparent" active-color="pink-8" class="menu-inferior__abas" no-caps
      dense align="justify">
      <q-route-tab v-for="item in itens" :key="item.to" :name="item.to" :to="item.to" :label="item.label"
        :icon="item.icon" class="menu-inferior__aba" />
    </q-tabs>
  </q-footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import '../css/menuInferior.scss'
const abaAtual = ref('/')
const itens = [
  { label: 'Calendário', icon: 'event', to: '/' },
  { label: 'Academia', icon: 'fitness_center', to: '/academia' },
  { label: 'Alarme', icon: 'alarm', to: '/despertador' },
  { label: 'Metas', icon: 'flag', to: '/metas' },
  { label: 'Pecados', icon: 'psychology', to: '/pecados' },
  { label: 'Financeiro', icon: 'payments', to: '/financeiro' }
]
</script>
