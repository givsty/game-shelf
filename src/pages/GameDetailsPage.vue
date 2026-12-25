<template>
  <q-page>
    <h1>Игра номер {{ route.params.id }}</h1>
    Детальное отображение игры
    <q-btn @click="goToGames" label="К списку игр" />
  </q-page>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const goToGames = () => router.push({ name: 'games' })
</script>
