
<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <router-view />
    </q-page-container>

    <BottomNavigation />
  </q-layout>
</template>

<script setup>
import BottomNavigation from '../components/navegadorInferior.vue'
</script>
