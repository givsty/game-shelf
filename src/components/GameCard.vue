<template>
  <q-card flat bordered>
    <q-card-section>
      <router-link :to="{ name: 'game-details', params: { id: game.id } }">
        {{ game.title }}
      </router-link>
      <GameStatusBadge :status="game.status" />
    </q-card-section>
  </q-card>
</template>

<script setup>
import GameStatusBadge from '@/components/GameStatusBadge.vue'
defineProps({
  game: { type: Object, required: true },
})
</script>
