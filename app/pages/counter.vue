<script setup lang="ts">
import { useCounter } from '#imports'

const { count, increment } = useCounter()
</script>

<template>
  <div class="w-full flex flex-col items-center justify-center">
    <h1 class="text-4xl font-bold mb-4">
      Counter Page
    </h1>
    <div class="text-lg mb-4">
      Current Count: {{ count }}
    </div>
    <button
      class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      @click="increment"
    >
      Increment
    </button>
  </div>
</template>

<style scoped>

</style>
