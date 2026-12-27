<template>
  <q-page class="q-pa-md">
    <q-table :rows="games" :columns="columns" row-key="id">
      <template #body-cell-title="props">
        <q-td :props="props">
          <router-link :to="{ name: 'game-details', params: { id: props.row.id } }">
            {{ props.row.title }}
          </router-link>
        </q-td>
      </template>
    </q-table>
    <q-list>
      <q-item
        v-for="game in games"
        :key="game.id"
        :to="{ name: 'game-details', params: { id: game.id } }"
      >
        <q-item-section>{{ game.title }}</q-item-section>
      </q-item>
    </q-list>
    <q-btn color="secondary" to="/" label="На главную" no-caps />
  </q-page>
</template>

<script setup>
const games = [
  {
    id: 1,
    title: 'Cyberpunk 2077',
  },
  {
    id: 5,
    title: 'Red Dead Redemption 2',
  },
]
const columns = [
  {
    name: 'title',
    label: 'Название',
    field: 'title',
    sortable: true,
  },
]
</script>
