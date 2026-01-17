<script setup lang="ts">
import { useRoute } from '#app'
import { useFakeParagraphs } from '~/composables/useFakeWords'

const postId = useRoute().params.id as string
const { paragraphs } = useFakeParagraphs(Number.parseInt(postId))
</script>

<template>
  <div class="w-full max-w-3xl mx-auto p-4">
    <h1 class="text-4xl font-bold mb-6">
      Post {{ postId }}
    </h1>
    <NuxtLink to="/" class="text-blue-500 hover:underline mb-6 inline-block">
      &larr; Back to Home
    </NuxtLink>
    <div
      v-for="(paragraph, index) in paragraphs"
      :key="index"
      class="mb-4"
    >
      <p class="text-lg leading-relaxed">
        {{ paragraph }}
      </p>
    </div>
  </div>
</template>

<style scoped>

</style>
