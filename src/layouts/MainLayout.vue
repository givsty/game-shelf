<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-btn flat label="Выйти" @click="logout" />
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Game-shelf </q-toolbar-title>

        <div>Quasar v{{ $q.version }}</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Навигация </q-item-label>

        <q-item to="/" exact>
          <q-item-section>Главная</q-item-section>
        </q-item>

        <q-item :to="{ name: 'games' }">
          <q-item-section>Библиотека</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useGamesStore } from '@/stores/games'
import { useAuthStore } from '@/stores/auth'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const store = useGamesStore()
const router = useRouter()
const authStore = useAuthStore()
onMounted(() => store.loadGames())

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function logout() {
  authStore.logout()
  router.replace({ name: 'login' })
}
</script>
