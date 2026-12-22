
<template>
  <q-footer class="bg-white text-grey-7">
    <q-tabs
      v-model="abaAtual"
      indicator-color="transparent"
      active-color="pink-7"
      class="bottom-navigation"
      no-caps
      dense
    >
      <q-route-tab
        v-for="item in itens"
        :key="item.to"
        :name="item.to"
        :to="item.to"
        :label="item.label"
        :icon="item.icon"
      />
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref } from 'vue'

const abaAtual = ref('/calendario')

const itens = [
  { label: 'Academia', icon: 'fitness_center', to: '/academia' },
  { label: 'Alarme', icon: 'alarm', to: '/despertador' },
  { label: 'Calendário', icon: 'event', to: '/calendario' },
  { label: 'Metas', icon: 'flag', to: '/metas' },
  { label: 'Pecados', icon: 'calculate', to: '/pecados' },
  { label: 'Financeiro', icon: 'payments', to: '/financeiro' }
]
</script>

<style scoped>
.bottom-navigation {
  min-height: 65px;
}

.bottom-navigation :deep(.q-tab) {
  min-width: 0;
  padding: 0 2px;
}

.bottom-navigation :deep(.q-tab__label) {
  font-size: 10px;
}

.bottom-navigation :deep(.q-tab__icon) {
  font-size: 22px;
}
</style>
