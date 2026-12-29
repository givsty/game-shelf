import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(localStorage.getItem('gameshelf-auth') === 'true')
  const login = (username, password) => {
    if (username !== 'player' || password !== 'demo123') {
      return false
    }

    isAuthenticated.value = true
    localStorage.setItem('gameshelf-auth', 'true')
    return true
  }

  const logout = () => {
    isAuthenticated.value = false
    localStorage.removeItem('gameshelf-auth')
  }

  return { isAuthenticated, login, logout }
})
