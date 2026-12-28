import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getGames, createGame, patchGame, deleteGame } from '@/services/gamesApi'

export const useGamesStore = defineStore('games', () => {
  const games = ref([])
  const loading = ref(false)
  const error = ref('')
  const totalGames = computed(() => games.value.length)
  const completedCount = computed(() => games.value.filter((e) => e.status === 'completed').length)

  async function addGames({ title, status }) {
    try {
      const created = await createGame({ title, status })
      games.value.push(created)
      return true
    } catch {
      return false
    }
  }

  async function updateGame(id, changes) {
    const game = games.value.find((game) => String(game.id) === String(id))
    if (!game) {
      return false
    }
    try {
      const updated = await patchGame(id, changes)
      Object.assign(game, updated)
      return true
    } catch {
      return false
    }
  }

  async function removeGame(id) {
    try {
      await deleteGame(id)
      games.value = games.value.filter((game) => String(game.id) !== String(id))
      return true
    } catch {
      return false
    }
  }

  async function loadGames() {
    loading.value = true
    error.value = ''
    try {
      games.value = await getGames()
    } catch {
      error.value = 'Не удалось загрузить игры'
    } finally {
      loading.value = false
    }
  }

  return {
    games,
    totalGames,
    completedCount,
    addGames,
    updateGame,
    removeGame,
    loadGames,
    loading,
    error,
  }
})
