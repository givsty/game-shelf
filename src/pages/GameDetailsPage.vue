<template>
  <q-page class="q-pa-md">
    <section class="shelf-panel game-details q-pa-lg">
      <p v-if="loading">Загрузка…</p>
      <q-banner v-else-if="error" class="shelf-panel">
        {{ error }}
        <template #action>
          <q-btn flat label="Повторить загрузку" @click="retry" />
        </template>
      </q-banner>
      <template v-else>
        <h1 class="text-h4 text-weight-bold q-mt-none q-mb-md">
          {{ selectedGame?.title ?? 'Игра не найдена' }}
        </h1>
        <GameStatusBadge v-if="selectedGame" :status="selectedGame.status" />
        <p v-if="selectedGame?.status === 'completed' && selectedGame.completedAt" class="q-mt-md">
          Дата завершения: {{ selectedGame.completedAt }}
        </p>
      </template>
      <div class="q-mt-lg">
        <q-btn color="primary" no-caps label="К списку игр" @click="goToGames" />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import { useGamesData } from '@/composables/useGameData'
import GameStatusBadge from '@/components/GameStatusBadge.vue'

const { games, loading, error, retry } = useGamesData()
const route = useRoute()
const router = useRouter()
const selectedGame = computed(() => games.value.find((game) => String(game.id) === route.params.id))

const goToGames = () => router.push({ name: 'games' })
</script>

<style scoped>
.game-details {
  max-width: 720px;
}
</style>
