<template>
  <main class="q-pa-md">
    <q-form @submit="submitLogin">
      <q-input v-model="username" label="Логин" />
      <q-input v-model="password" label="Пароль" type="password" />
      <q-banner v-if="error">{{ error }}</q-banner>
      <q-btn type="submit" label="Войти" />
    </q-form>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const username = ref('')
const password = ref('')
const error = ref('')

const authStore = useAuthStore()
const router = useRouter()

const submitLogin = () => {
  if (!authStore.login(username.value, password.value)) {
    error.value = 'Неверный логин или пароль'
    return
  }

  error.value = ''
  router.replace({ name: 'games' })
}
</script>
