<script setup lang="ts">
const randomNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 100))
</script>

<template>
  <div class="w-full flex items-center justify-center">
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4 p-4">
      <div
        v-for="(number, index) in randomNumbers"
        :key="index"
        class="bg-blue-500 text-white text-center py-6 rounded-lg text-2xl font-bold"
      >
        <NuxtLink :to="`/posts/${number}`">
          {{ number }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
