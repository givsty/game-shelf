import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('games', () => {
  const games = ref([])

  return { games }
})
