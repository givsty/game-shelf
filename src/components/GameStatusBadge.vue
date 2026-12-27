<template>
  <q-badge>{{ labels[props.status] }} </q-badge>
</template>

<script setup>
const props = defineProps({
  status: {
    type: String,
    required: true,
  },
})

const labels = {
  planned: 'В планах',
  playing: 'Играю',
  completed: 'Пройдено',
  dropped: 'Заброшено',
}
</script>
