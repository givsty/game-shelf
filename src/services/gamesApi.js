import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
})

export async function getGames() {
  const { data } = await api.get('/games')
  return data
}
