<template>
  <q-badge>{{ labels[props.genre] }} </q-badge>
</template>

<script setup>
const props = defineProps({
  genre: {
    type: String,
    required: true,
  },
})

const labels = {
  Action: 'Экшен',
  RPG: 'РПГ',
  Strategy: 'Стратегия',
  Adventure: 'Приключение',
  Puzzle: 'Головоломка',
}
</script>
