<script setup lang="ts">
</script>

<template>
  <UiCard class="w-full max-w-sm mx-auto">
    <UiCardHeader>
      <UiCardTitle>Dashboard Page</UiCardTitle>
      <UiCardDescription>
        This is the Dashboard page.
      </UiCardDescription>
    </UiCardHeader>
    <UiCardContent>
      <p>Welcome to the Dashboard page!</p>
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
