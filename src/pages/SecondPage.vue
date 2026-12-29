<template>
  <q-page class="q-pa-md">
    <q-btn @click="openAddDialog" label="Добавить игру" />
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
          <GameCard :game="props.row" @edit="openEditDialog" @remove="confirmRemoveGame" />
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
          <q-btn flat label="Редактировать" @click="openEditDialog(props.row)" />
          <q-btn flat color="negative" label="Удалить" @click="confirmRemoveGame(props.row)" />
        </q-td>
      </template>
    </q-table>
    <q-dialog v-model="addDialogOpen">
      <q-card>
        <q-card-section>
          {{ editingId === null ? 'Добавить игру' : 'Редактировать игру' }}
        </q-card-section>

        <q-form @submit="saveGame">
          <q-card-section>
            <q-input
              v-model="newGameTitle"
              label="Название игры"
              outlined
              :rules="[(value) => !!value.trim() || 'Введи название игры']"
            />
            <q-select
              v-model="newGameStatus"
              :options="statusOptions"
              label="Статус"
              outlined
              emit-value
              map-options
            />
            <q-banner v-if="saveError">{{ saveError }}</q-banner>
          </q-card-section>

          <q-card-actions align="right">
            <q-btn flat label="Отмена" v-close-popup />
            <q-btn type="submit" color="primary" label="Сохранить" :loading="saving" />
          </q-card-actions>
        </q-form>
      </q-card>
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
import { useQuasar } from 'quasar'

const $q = useQuasar()
const gamesStore = useGamesStore()

const { games, loading, error } = storeToRefs(gamesStore)
const search = ref('')
const addDialogOpen = ref(false)
const newGameTitle = ref('')
const saving = ref(false)
const saveError = ref('')
const editingId = ref(null)

const openAddDialog = () => {
  editingId.value = null
  newGameTitle.value = ''
  newGameStatus.value = 'planned'
  saveError.value = ''
  addDialogOpen.value = true
}

const openEditDialog = (game) => {
  editingId.value = game.id
  newGameTitle.value = game.title
  newGameStatus.value = game.status
  saveError.value = ''
  addDialogOpen.value = true
}

async function saveGame() {
  if (saving.value) return

  saving.value = true
  saveError.value = ''

  try {
    const changes = {
      title: newGameTitle.value.trim(),
      status: newGameStatus.value,
    }
    const saved =
      editingId.value === null
        ? await gamesStore.addGames(changes)
        : await gamesStore.updateGame(editingId.value, changes)

    if (saved) {
      newGameTitle.value = ''
      newGameStatus.value = 'planned'
      addDialogOpen.value = false
    } else {
      saveError.value = 'Не удалось сохранить игру'
    }
  } finally {
    saving.value = false
  }
}
const confirmRemoveGame = (game) => {
  $q.dialog({
    title: 'Удалить игру?',
    message: `«${game.title}» будет удалена из библиотеки.`,
    cancel: true,
  }).onOk(async () => {
    const removed = await gamesStore.removeGame(game.id)
    $q.notify({
      type: removed ? 'positive' : 'negative',
      message: removed ? 'Игра удалена' : 'Не удалось удалить игру',
    })
  })
}
const newGameStatus = ref('planned')
const statusOptions = [
  { label: 'В планах', value: 'planned' },
  { label: 'Играю', value: 'playing' },
  { label: 'Пройдено', value: 'completed' },
  { label: 'Заброшено', value: 'dropped' },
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
