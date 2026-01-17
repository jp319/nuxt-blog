<script setup lang="ts">
import { useFetch } from '#app'

const { data, pending } = useFetch('/api/foo', {
  server: false,
})
</script>

<template>
  <UiCard class="w-full max-w-sm mx-auto">
    <UiCardHeader>
      <UiCardTitle>Foo Page</UiCardTitle>
      <UiCardDescription>
        This is the Foo page.
      </UiCardDescription>
    </UiCardHeader>
    <UiCardContent>
      <p>Welcome to the Foo page!</p>
      <UiSeparator class="my-4" />
      <div v-if="pending">
        <p>Loading data from <code>`api/foo`</code>...</p>
      </div>
      <div v-if="data && !pending" class="flex flex-col gap-2">
        <p>Foo Data from <code>`api/foo`</code>.</p>
        <div class="p-4 border rounded">
          <pre>{{ data }}</pre>
        </div>
      </div>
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
