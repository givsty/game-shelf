<template>
  <q-page>
    <h1>Игра номер {{ route.params.id }}</h1>
    Детальное отображение игры
  </q-page>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
