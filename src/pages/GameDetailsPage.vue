<template>
  <q-page>
    <h2>{{ selectedGame?.title ?? 'Игра не найдена' }}</h2>
    <GameStatusBadge v-if="selectedGame" :status="selectedGame.status" />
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
const { games } = storeToRefs(gamesStore)
const selectedGame = computed(() => games.value.find((game) => String(game.id) === route.params.id))

const goToGames = () => router.push({ name: 'games' })
</script>
