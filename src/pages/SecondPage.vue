<template>
  <q-page class="q-pa-md">
    <q-btn @click="addDialogOpen = true" label="Добавить игру" />
    <q-input v-model="search" label="Поиск по названию" />
    <q-banner v-if="error">{{ error }}</q-banner>
    <q-table
      :rows="games"
      :columns="columns"
      row-key="id"
      :filter="search"
      :grid="$q.screen.lt.md"
      :loading="loading"
    >
      <template #item="props">
        <div class="col-12 col-sm-6 q-pa-xs">
          <GameCard :game="props.row" />
        </div>
      </template>
      <template #body-cell-status="props">
        <q-td :props="props">
          <GameStatusBadge :status="props.row.status" />
        </q-td>
      </template>
      <template #body-cell-title="props">
        <q-td :props="props">
          <router-link :to="{ name: 'game-details', params: { id: props.row.id } }">
            {{ props.row.title }}
          </router-link>
        </q-td>
      </template>
    </q-table>
    <q-dialog v-model="addDialogOpen">
      <q-dialog v-model="addDialogOpen">
        <q-card>
          <q-card-section>
            <h2 class="text-h6 q-ma-none">Добавить игру</h2>
          </q-card-section>

          <q-card-actions align="right">
            <q-btn flat label="Отмена" v-close-popup />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </q-dialog>
    <q-btn color="secondary" to="/" label="На главную" no-caps />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import GameStatusBadge from '@/components/GameStatusBadge.vue'
import GameCard from '@/components/GameCard.vue'
import { storeToRefs } from 'pinia'
import { useGamesStore } from '@/stores/games.js'

const gamesStore = useGamesStore()

const { games, loading, error } = storeToRefs(gamesStore)
const search = ref('')
const addDialogOpen = ref(false)

const columns = [
  {
    name: 'title',
    label: 'Название',
    field: 'title',
    sortable: true,
  },
  { name: 'status', label: 'Статус', field: 'status' },
]
</script>
