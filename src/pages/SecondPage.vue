<template>
  <q-page class="q-pa-md">
    <header class="library-heading">
      <h1>Библиотека игр</h1>
      <q-btn
        unelevated
        no-caps
        color="primary"
        icon="add"
        label="Добавить игру"
        @click="openAddDialog"
      />
    </header>

    <div class="library-filters">
      <div class="row q-col-gutter-md">
        <div class="col-12 col-sm-6 col-md-3">
          <q-input v-model="search" label="Поиск по названию" dark outlined dense clearable>
            <template #prepend>
              <q-icon name="search" />
            </template>
          </q-input>
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <q-select
            v-model="statusFilter"
            :options="statusOptions"
            label="Статус"
            dark
            outlined
            dense
            clearable
            emit-value
            map-options
          />
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <q-select
            v-model="genreFilter"
            :options="genreOptions"
            label="Жанр"
            dark
            outlined
            dense
            clearable
            emit-value
            map-options
          />
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <q-select
            v-model="platformFilter"
            :options="platformOptions"
            label="Платформа"
            dark
            outlined
            dense
            clearable
            emit-value
            map-options
          />
        </div>
      </div>
    </div>

    <q-banner v-if="error" class="shelf-panel q-mb-md">
      {{ error }}
      <template #action>
        <q-btn flat label="Повторить загрузку" @click="retry" />
      </template>
    </q-banner>
    <q-table
      class="library-table"
      dark
      flat
      bordered
      :rows="filteredGames"
      :columns="columns"
      row-key="id"
      :filter="search"
      :grid="$q.screen.lt.md"
      :loading="loading"
      :no-data-label="
        games.length ? 'Игры по заданным условиям не найдены' : 'В библиотеке пока нет игр'
      "
      no-results-label="Игры по заданным условиям не найдены"
      rows-per-page-label="Игр на странице:"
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

      <template #body-cell-genre="props">
        <q-td :props="props">
          <GameGenre v-if="props.row.genre" :genre="props.row.genre" />
          <span v-else>—</span>
        </q-td>
      </template>
      <template #body-cell-platform="props">
        <q-td :props="props">
          <GamePlatrorm v-if="props.row.platform" :platform="props.row.platform" />
          <span v-else>—</span>
        </q-td>
      </template>
      <template #body-cell-title="props">
        <q-td :props="props">
          <router-link
            class="game-title"
            :to="{ name: 'game-details', params: { id: props.row.id } }"
          >
            {{ props.row.title }}
          </router-link>
        </q-td>
      </template>
      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn flat dense no-caps label="Редактировать" @click="openEditDialog(props.row)" />
          <q-btn
            flat
            dense
            no-caps
            class="library-remove q-ml-sm"
            label="Удалить"
            @click="confirmRemoveGame(props.row)"
          />
        </q-td>
      </template>
    </q-table>
    <q-dialog v-model="addDialogOpen">
      <q-card class="text-dark">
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
            <q-select
              v-model="newGameGenre"
              :options="genreOptions"
              label="Жанр"
              outlined
              emit-value
              map-options
              :rules="[(value) => !!value || 'Выбери жанр']"
            />
            <q-select
              v-model="newGamePlatform"
              :options="platformOptions"
              label="Платформа"
              outlined
              emit-value
              map-options
              :rules="[(value) => !!value || 'Выбери платформу']"
            />
            <q-input
              v-model.number="newGameHours"
              type="number"
              label="Количество часов"
              outlined
              min="0"
              step="any"
              :rules="[
                (value) =>
                  (value != null &&
                    value !== '' &&
                    Number.isFinite(Number(value)) &&
                    Number(value) >= 0) ||
                  'Введи число от 0 и больше',
              ]"
            />
            <q-date
              v-if="newGameStatus === 'completed'"
              v-model="newGameCompletedAt"
              mask="YYYY-MM-DD"
              title="Дата завершения"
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
    <q-btn class="q-mt-md" color="secondary" to="/" label="На главную" no-caps />
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import GameStatusBadge from '@/components/GameStatusBadge.vue'
import GameCard from '@/components/GameCard.vue'
import { useQuasar } from 'quasar'
import GameGenre from '@/components/GameGenre.vue'
import GamePlatrorm from '@/components/GamePlatrorm.vue'
import { useGamesData } from '@/composables/useGameData'

const $q = useQuasar()
const { gamesStore, games, loading, error, retry } = useGamesData()
const search = ref('')
const statusFilter = ref(null)
const genreFilter = ref(null)
const platformFilter = ref(null)
const addDialogOpen = ref(false)
const newGameTitle = ref('')
const newGameGenre = ref(null)
const newGamePlatform = ref(null)
const newGameHours = ref(0)
const saving = ref(false)
const saveError = ref('')
const editingId = ref(null)
const newGameCompletedAt = ref(null)

const filteredGames = computed(() => {
  return games.value.filter((game) => {
    const matchesStatus = !statusFilter.value || game.status === statusFilter.value
    const matchesGenre = !genreFilter.value || game.genre === genreFilter.value
    const matchesPlatform = !platformFilter.value || game.platform === platformFilter.value

    return matchesStatus && matchesGenre && matchesPlatform
  })
})

const openAddDialog = () => {
  newGameCompletedAt.value = null
  newGameGenre.value = null
  newGamePlatform.value = null
  newGameHours.value = 0
  editingId.value = null
  newGameTitle.value = ''
  newGameStatus.value = 'planned'
  saveError.value = ''
  addDialogOpen.value = true
}

const openEditDialog = (game) => {
  newGameGenre.value = game.genre ?? null
  newGamePlatform.value = game.platform ?? null
  newGameHours.value = game.hoursPlayed ?? 0
  newGameCompletedAt.value = game.completedAt ?? null
  editingId.value = game.id
  newGameTitle.value = game.title
  newGameStatus.value = game.status
  saveError.value = ''
  addDialogOpen.value = true
}

async function saveGame() {
  if (saving.value) return

  if (newGameStatus.value === 'completed' && !newGameCompletedAt.value) {
    saveError.value = 'Выбери дату завершения игры'
    return
  }
  saving.value = true
  saveError.value = ''
  try {
    const changes = {
      title: newGameTitle.value.trim(),
      status: newGameStatus.value,
      completedAt: newGameStatus.value === 'completed' ? newGameCompletedAt.value : null,
      genre: newGameGenre.value,
      hoursPlayed: newGameHours.value,
      platform: newGamePlatform.value,
    }
    const saved =
      editingId.value === null
        ? await gamesStore.addGames(changes)
        : await gamesStore.updateGame(editingId.value, changes)

    if (saved) {
      newGameTitle.value = ''
      newGameStatus.value = 'planned'
      addDialogOpen.value = false
      $q.notify({
        type: 'positive',
        message: editingId.value === null ? 'Игра добавлена' : 'Изменения сохранены',
      })
    } else {
      saveError.value = 'Не удалось сохранить игру'
      $q.notify({ type: 'negative', message: saveError.value })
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

const genreOptions = [
  { label: 'Экшен', value: 'Action' },
  { label: 'РПГ', value: 'RPG' },
  { label: 'Стратегия', value: 'Strategy' },
  { label: 'Приключение', value: 'Adventure' },
  { label: 'Головоломка', value: 'Puzzle' },
]

const platformOptions = [
  { label: 'ПК', value: 'PC' },
  { label: 'Консоль', value: 'Console' },
  { label: 'Nintendo Switch', value: 'Switch' },
  { label: 'Мобильные устройства', value: 'Mobile' },
]
const columns = [
  {
    name: 'title',
    label: 'Название',
    field: 'title',
    align: 'left',
    sortable: true,
  },
  { name: 'status', label: 'Статус', field: 'status', align: 'left' },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left' },
  { name: 'platform', label: 'Платформа', field: 'platform', align: 'left' },
  { name: 'hoursPlayed', label: 'Часы', field: 'hoursPlayed', align: 'right', sortable: true },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
]
</script>

<style scoped>
.library-heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 20px;
  margin-bottom: 16px;
}

.library-heading h1 {
  margin: 0;
  color: #fff;
  font-size: clamp(1.65rem, 3vw, 2.2rem);
  font-weight: 700;
  line-height: 1.15;
  text-shadow: 0 2px 6px rgba(12, 16, 34, 0.85);
}

.library-filters {
  margin-bottom: 16px;
  padding: 16px;
  border: 1px solid var(--shelf-border);
  border-radius: 12px;
  background-color: var(--shelf-surface);
}

.library-table {
  border-color: var(--shelf-border);
  border-radius: 12px;
  background-color: var(--shelf-surface);
  color: var(--shelf-text);
}

.library-table.q-table--grid {
  background-color: transparent;
}

.library-table :deep(thead th) {
  background-color: #372c51;
  color: var(--shelf-text);
  font-weight: 700;
}

.library-table :deep(tbody tr:nth-child(even)) {
  background-color: var(--shelf-surface-muted);
}

.library-table :deep(.q-table__bottom),
.library-table :deep(.q-table__bottom--nodata) {
  border-radius: 0 0 12px 12px;
  background-color: var(--shelf-surface);
}

.game-title {
  color: var(--shelf-link);
  font-weight: 600;
  text-decoration: none;
}

.library-remove {
  color: var(--shelf-danger);
}

.game-title:hover,
.game-title:focus-visible {
  text-decoration: underline;
}
</style>
