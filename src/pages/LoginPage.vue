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
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')

const authStore = useAuthStore()

const submitLogin = () => {
  if (!authStore.login(username.value, password.value)) {
    error.value = 'Неверный логин или пароль'
    return
  }

  error.value = ''
  const redirect = route.query.redirect

  if (
    typeof redirect === 'string' &&
    redirect.startsWith('/') &&
    router.resolve(redirect).meta.requiresAuth
  ) {
    router.replace(redirect)
    return
  }

  router.replace({ name: 'games' })
}
</script>
