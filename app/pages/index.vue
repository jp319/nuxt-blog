<script setup lang="ts">
const randomNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 100))
</script>

<template>
  <div class="flex w-full items-center justify-center">
    <div
      class="
        grid grid-cols-1 gap-4 p-4
        md:grid-cols-5
      "
    >
      <div
        v-for="(number, index) in randomNumbers"
        :key="index"
        class="
          rounded-lg bg-blue-500 py-6 text-center text-2xl font-bold text-white
        "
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
