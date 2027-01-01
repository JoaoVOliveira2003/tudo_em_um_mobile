<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <router-view />
    </q-page-container>

    <navegadorInferior />
  </q-layout>
</template>

<script setup>
import navegadorInferior from '../components/navegadorInferior.vue'
</script>
