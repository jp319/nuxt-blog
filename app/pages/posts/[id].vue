<script setup lang="ts">
import { useRoute } from '#app'
import { useFakeParagraphs } from '~/composables/useFakeWords'

const postId = useRoute().params.id as string
const { paragraphs } = useFakeParagraphs(Number.parseInt(postId))
</script>

<template>
  <div class="mx-auto w-full max-w-3xl p-4">
    <h1 class="mb-6 text-4xl font-bold">
      Post {{ postId }}
    </h1>
    <NuxtLink
      to="/"
      class="
        mb-6 inline-block text-blue-500
        hover:underline
      "
    >
      &larr; Back to Home
    </NuxtLink>
    <div
      v-for="(paragraph, index) in paragraphs"
      :key="index"
      class="mb-4"
    >
      <p class="text-lg/relaxed">
        {{ paragraph }}
      </p>
    </div>
  </div>
</template>

<style scoped>

</style>
