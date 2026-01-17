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
  <button :disabled="loading" @click="signIn">
    Sign In with Github
    <Icon
      v-if="!loading"
      name="mdi:github"
      class="h-4 w-4"
    />
    <LoaderCircle v-if="loading" class="h-4 w-4 animate-spin" />
  </button>
</template>

<style scoped>

</style>
