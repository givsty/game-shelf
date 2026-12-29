<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="shelf-header">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>GameShelf</q-toolbar-title>

        <q-btn flat no-caps label="Выйти" @click="logout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" class="shelf-drawer" dark show-if-above bordered>
      <q-list class="q-pa-sm">
        <q-item-label header> Навигация </q-item-label>

        <q-item to="/" exact active-class="shelf-nav-active">
          <q-item-section>Главная</q-item-section>
        </q-item>

        <q-item :to="{ name: 'games' }" active-class="shelf-nav-active">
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

<style scoped>
.shelf-header {
  border-bottom: 1px solid var(--shelf-border);
  background-color: var(--shelf-background);
  color: var(--shelf-text);
}

.shelf-header :deep(.q-toolbar) {
  min-height: 56px;
}

:deep(.shelf-drawer) {
  background-color: var(--shelf-surface);
  color: var(--shelf-muted);
}

.q-item {
  border-radius: 8px;
}

.q-item.shelf-nav-active {
  background-color: #3b2e59;
  color: var(--shelf-text);
}
</style>
