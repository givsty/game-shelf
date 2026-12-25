<template>
  <q-page class="flex flex-center">
    <div class="column items-center">
      <h1>Моя библиотека</h1>

      <q-btn
        class="q-mt-md"
        color="primary"
        :to="{ name: 'games' }"
        label="Открыть список игр"
        no-caps
      />
    </div>
  </q-page>
</template>

<script setup></script>
