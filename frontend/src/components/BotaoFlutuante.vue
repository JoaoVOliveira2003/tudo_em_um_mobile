<template>
  <q-btn round unelevated icon="add" color="positive" size="lg" class="botao-flutuante" @click="$emit('click')" />
</template>

<script setup lang="ts">
defineEmits(['click'])
</script>

<style scoped>
.botao-flutuante {
  position: fixed;
  right: 20px;
  bottom: 85px;
  width: 60px;
  height: 60px;
  background: #16A34A !important;
  color: white;
  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
  z-index: 1000;
}
</style>
