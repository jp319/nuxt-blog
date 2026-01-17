<script setup lang="ts">
import { createAuthClient } from 'better-auth/client'
import { LoaderCircle } from 'lucide-vue-next'

const authClient = createAuthClient()
const loading = ref(false)

async function signIn() {
  loading.value = true
  await authClient.signIn.social({
    provider: 'github',
    callbackURL: '/dashboard',
  })
  loading.value = false
}
</script>

<template>
  <UiButton
    variant="outline"
    type="button"
    :disabled="loading"
    @click="signIn"
  >
    <LoaderCircle v-if="loading" class="size-4 animate-spin" />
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
