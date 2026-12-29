<template>
  <q-page>
    <p v-if="loading">Загрузка…</p>
    <q-banner v-else-if="error">
      {{ error }}
      <template #action>
        <q-btn flat label="Повторить загрузку" @click="gamesStore.loadGames()" />
      </template>
    </q-banner>
    <template v-else>
      <h2>{{ selectedGame?.title ?? 'Игра не найдена' }}</h2>
      <GameStatusBadge v-if="selectedGame" :status="selectedGame.status" />
      <p v-if="selectedGame?.status === 'completed' && selectedGame.completedAt">
        Дата завершения: {{ selectedGame.completedAt }}
      </p>
    </template>
    <q-btn @click="goToGames" label="К списку игр" />
  </q-page>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useGamesStore } from '@/stores/games.js'
import GameStatusBadge from '@/components/GameStatusBadge.vue'

const route = useRoute()
const router = useRouter()
const gamesStore = useGamesStore()
const { games, loading, error } = storeToRefs(gamesStore)
const selectedGame = computed(() => games.value.find((game) => String(game.id) === route.params.id))

const goToGames = () => router.push({ name: 'games' })
</script>
