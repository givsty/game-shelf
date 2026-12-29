<template>
  <q-card class="shelf-panel" dark flat>
    <q-card-section>
      <router-link class="game-title" :to="{ name: 'game-details', params: { id: game.id } }">
        {{ game.title }}
      </router-link>
      <GameStatusBadge :status="game.status" />
      <q-card-actions>
        <q-btn flat no-caps label="Редактировать" @click="emit('edit', game)" />
        <q-btn flat no-caps class="game-remove" label="Удалить" @click="emit('remove', game)" />
      </q-card-actions>
    </q-card-section>
  </q-card>
</template>

<script setup>
import GameStatusBadge from '@/components/GameStatusBadge.vue'
defineProps({
  game: { type: Object, required: true },
})
const emit = defineEmits(['edit', 'remove'])
</script>

<style scoped>
.game-title {
  margin-right: 8px;
  color: var(--shelf-link);
  font-weight: 600;
}

.game-remove {
  color: var(--shelf-danger);
}
</style>
