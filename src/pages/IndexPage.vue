<template>
  <q-page class="flex flex-center q-pa-md">
    <div class="shelf-panel column items-center text-center q-pa-lg">
      <h1 class="text-h4 text-weight-bold q-mt-none q-mb-md">Моя библиотека</h1>
      <p class="text-subtitle1 q-mb-none">
        Всего игр: {{ totalGames }} · Пройдено: {{ completedCount }}
      </p>
      <q-btn
        class="q-mt-md"
        color="primary"
        :to="{ name: 'games' }"
        label="Открыть список игр"
        no-caps
      />
    </div>
  </q-page>
</template>

<script setup>
import { useGamesStore } from '@/stores/games'
import { storeToRefs } from 'pinia'
const gamesStore = useGamesStore()

const { totalGames, completedCount } = storeToRefs(gamesStore)
</script>
