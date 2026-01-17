<script setup lang="ts">
import { useRoute } from '#app'
import { useFakeParagraphs } from '~/composables/useFakeWords'

const postId = useRoute().params.id as string
const { paragraphs } = useFakeParagraphs(Number.parseInt(postId))
</script>

<template>
  <UiCard class="w-full max-w-lg mx-auto my-4">
    <UiCardHeader>
      <UiCardTitle>Post Page</UiCardTitle>
      <UiCardDescription>
        Viewing Post #{{ postId }}
      </UiCardDescription>
    </UiCardHeader>
    <UiCardContent class="space-y-4">
      <p v-for="(paragraph, index) in paragraphs" :key="index">
        {{ paragraph }}
      </p>
    </UiCardContent>
    <UiCardFooter>
      <UiButton as-child variant="link">
        <NuxtLink to="/">
          Go to Index
        </NuxtLink>
      </UiButton>
    </UiCardFooter>
  </UiCard>
</template>

<style scoped>

</style>
