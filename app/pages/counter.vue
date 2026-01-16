<script setup lang="ts">
import { useCounter } from '#imports'

const { count, increment } = useCounter()
</script>

<template>
  <UiCard class="w-full max-w-sm mx-auto">
    <UiCardHeader>
      <UiCardTitle>Counter Page</UiCardTitle>
      <UiCardDescription>
        Simple Counter Example
      </UiCardDescription>
    </UiCardHeader>
    <UiCardContent class="flex flex-col items-center gap-4">
      <p class="text-2xl">
        Count: {{ count }}
      </p>
      <UiButton @click="increment">
        Increment
      </UiButton>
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
