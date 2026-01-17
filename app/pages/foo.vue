<script setup lang="ts">
import { useFetch } from '#app'

const { data, pending } = useFetch('/api/foo', {
  server: false,
})
</script>

<template>
  <div class="w-full flex flex-col items-center justify-center">
    <h1 class="text-4xl font-bold mb-4">
      Foo Page
    </h1>
    <div v-if="pending" class="text-lg">
      Loading...
    </div>
    <div v-else class="text-lg">
      Data: {{ data }}
    </div>
  </div>
</template>

<style scoped>

</style>
