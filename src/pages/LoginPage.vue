<template>
  <main class="shelf-screen flex flex-center q-pa-md">
    <q-form class="shelf-panel login-form q-pa-lg" @submit="submitLogin">
      <h1 class="text-h4 text-weight-bold q-ma-none">Вход в GameShelf</h1>
      <q-input v-model="username" label="Логин" dark outlined />
      <q-input v-model="password" label="Пароль" type="password" dark outlined />
      <p v-if="error" class="login-error q-ma-none" role="alert">{{ error }}</p>
      <q-btn class="full-width" color="primary" unelevated no-caps type="submit" label="Войти" />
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

<style scoped>
.login-form {
  display: grid;
  gap: 16px;
  width: min(100%, 400px);
}

.login-error {
  color: var(--shelf-danger);
}
</style>
