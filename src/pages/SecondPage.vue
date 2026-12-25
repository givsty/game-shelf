<template>
  <q-page class="flex flex-center">
    <q-btn color="secondary" to="/" label="На главную" no-caps />
    <q-btn label="Открыть игру номер 7" :to="{ name: 'game-details', params: { id: '7' } }" />
  </q-page>
</template>

<script setup>
//
</script>
