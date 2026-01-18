<script setup lang="ts">
import { useAuthStore } from '~~/stores/auth'

const { loading, signIn } = await useAuthStore()
</script>

<template>
  <UiButton
    variant="outline"
    type="button"
    :disabled="loading"
    aria-label="Continue with Github"
    @click="signIn"
  >
    <Icon
      v-if="loading"
      class="size-4 animate-spin"
      name="lucide:loader-circle"
    />
    <Icon
      v-if="!loading"
      class="size-4"
      name="mdi:github"
    />
    <span class="ml-2">Continue with Github</span>
  </UiButton>
</template>

<style scoped>

</style>
