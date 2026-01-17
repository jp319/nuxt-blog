<script setup lang="ts">
import { useCounter } from '#imports'

const { count, increment } = useCounter()
</script>

<template>
  <div class="flex w-full flex-col items-center justify-center">
    <h1 class="mb-4 text-4xl font-bold">
      Counter Page
    </h1>
    <div class="mb-4 text-lg">
      Current Count: {{ count }}
    </div>
    <button
      class="
        rounded-sm bg-blue-500 px-4 py-2 text-white
        hover:bg-blue-600
      "
      @click="increment"
    >
      Increment
    </button>
  </div>
</template>

<style scoped>

</style>
