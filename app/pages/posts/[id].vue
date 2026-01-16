<script setup lang="ts">
import { useRoute } from '#app'

const postId = useRoute().params.id as string
</script>

<template>
  <UiCard class="w-full max-w-sm mx-auto">
    <UiCardHeader>
      <UiCardTitle>Post Page</UiCardTitle>
      <UiCardDescription>
        Viewing Post #{{ postId }}
      </UiCardDescription>
    </UiCardHeader>
    <UiCardContent>
      <p>This is the content of post #{{ postId }}.</p>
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
