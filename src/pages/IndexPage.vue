<template>
  <q-page class="flex flex-center">
    <div class="column items-center">
      <h1>Моя библиотека</h1>
      <h2>Всего игр - {{ totalGames }} Пройдено игр - {{ completedCount }}</h2>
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
