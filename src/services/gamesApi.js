import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
})

export async function getGames() {
  const { data } = await api.get('/games')
  return data
}

export async function createGame(game) {
  const { data } = await api.post('/games', game)
  return data
}

export async function patchGame(id, changes) {
  const { data } = await api.patch(`/games/${id}`, changes)
  return data
}

export async function deleteGame(id) {
  await api.delete(`/games/${id}`)
}
