import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGamesStore = defineStore('games', () => {
  const games = ref([
    {
      id: 1,
      title: 'Cyberpunk 2077',
      status: 'playing',
    },
    {
      id: 5,
      title: 'Red Dead Redemption 2',
      status: 'completed',
    },
    { id: 6, title: 'Call of Duty: Modern Warfare', status: 'playing' },
    { id: 7, title: 'Ведьмак 3: Дикая Охота', status: 'planned' },
    { id: 8, title: 'Grand Theft Auto V', status: 'completed' },
    { id: 9, title: 'Elden Ring', status: 'playing' },
    { id: 10, title: 'Dark Souls III', status: 'dropped' },
    { id: 11, title: 'God of War', status: 'planned' },
    { id: 12, title: 'Portal 2', status: 'completed' },
    { id: 13, title: 'Hades', status: 'planned' },
    { id: 14, title: 'DOOM Eternal', status: 'playing' },
    { id: 15, title: 'Hollow Knight', status: 'completed' },
  ])

  const totalGames = computed(() => games.value.length)
  const completedCount = computed(() => games.value.filter((e) => e.status === 'completed').length)

  const addGames = ({ title, status }) => {
    const id = Math.max(0, ...games.value.map((game) => game.id)) + 1
    games.value.push({ id, title, status })
  }

  const updateGame = (id, changes) => {
    const game = games.value.find((game) => String(game.id) === String(id))
    if (!game) {
      return false
    }
    Object.assign(game, changes)
    return true
  }
  
  const removeGame = (id) => {
    const previousLength = games.value.length
    games.value = games.value.filter((game) => String(game.id) !== String(id))
    return games.value.length < previousLength
  }
  return { games, totalGames, completedCount, addGames, updateGame, removeGame }
})
