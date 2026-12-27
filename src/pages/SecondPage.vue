<template>
  <q-page class="q-pa-md">
    <q-input v-model="search" label="Поиск по названию" />
    <q-table :rows="games" :columns="columns" row-key="id" :filter="search" :grid="$q.screen.lt.md">
      <template #item="props">
        <div class="col-12 col-sm-6 q-pa-xs">
          <q-card flat bordered>
            <q-card-section>
              <router-link :to="{ name: 'game-details', params: { id: props.row.id } }">
                {{ props.row.title }}
              </router-link>
              <GameStatusBadge :status="props.row.status" />
            </q-card-section>
          </q-card>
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
    <q-btn color="secondary" to="/" label="На главную" no-caps />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import GameStatusBadge from '@/components/GameStatusBadge.vue'
const search = ref('')
const games = [
  {
    id: 1,
    title: 'Cyberpunk 2077',
    status: 'playing',
  },
  {
    id: 5,
    title: 'Red Dead Redemption 2',
    status: 'completed',
  },
  { id: 6, title: 'Call of Duty: Modern Warfare', status: 'playing' },
  { id: 7, title: 'Ведьмак 3: Дикая Охота', status: 'planned' },
  { id: 8, title: 'Grand Theft Auto V', status: 'completed' },
  { id: 9, title: 'Elden Ring', status: 'playing' },
  { id: 10, title: 'Dark Souls III', status: 'dropped' },
  { id: 11, title: 'God of War', status: 'planned' },
  { id: 12, title: 'Portal 2', status: 'completed' },
  { id: 13, title: 'Hades', status: 'planned' },
  { id: 14, title: 'DOOM Eternal', status: 'playing' },
  { id: 15, title: 'Hollow Knight', status: 'completed' },
]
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
