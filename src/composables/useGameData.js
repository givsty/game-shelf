import { useGamesStore } from '@/stores/games'
import { storeToRefs } from 'pinia'

export function useGamesData() {
  const gamesStore = useGamesStore()
  const { games, loading, error } = storeToRefs(gamesStore)

  return { gamesStore, games, loading, error, retry: gamesStore.loadGames }
}
