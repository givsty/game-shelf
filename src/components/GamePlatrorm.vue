<template>
  <q-badge>{{ labels[props.platform] }} </q-badge>
</template>

<script setup>
const props = defineProps({
  platform: {
    type: String,
    required: true,
  },
})

const labels = {
  PC: 'ПК',
  Console: 'Консоль',
  Switch: 'Nintendo Switch',
  Mobile: 'Мобильные устройства',
}
</script>
