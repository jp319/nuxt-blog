<script setup lang="ts">
const randomNumbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 100))
</script>

<template>
  <div class="w-full flex items-center justify-center">
    <UiCard class="w-full max-w-sm">
      <UiCardHeader>
        <UiCardTitle>Nuxt Blog</UiCardTitle>
        <UiCardDescription>
          Nuxt Blog List
        </UiCardDescription>
        <UiCardAction>
          <UiButton as-child variant="link">
            <NuxtLink to="/foo">
              Go to Foo
            </NuxtLink>
          </UiButton>
        </UiCardAction>
      </UiCardHeader>
      <UiCardContent>
        <h1>Random Posts</h1>
        <ul class="list-disc list-inside indent-1">
          <li v-for="(number, index) in randomNumbers" :key="index">
            <UiButton
              as-child
              variant="link"
              size="sm"
              class="p-0"
            >
              <NuxtLink :to="`/posts/${number}`">
                Post #{{ number }}
              </NuxtLink>
            </UiButton>
          </li>
        </ul>
      </UiCardContent>
      <UiCardFooter class="flex flex-col gap-2">
        <UiButton as-child variant="link">
          <NuxtLink to="/counter">
            Go to Counter
          </NuxtLink>
        </UiButton>
        <GithubAuthButton />
      </UiCardFooter>
    </UiCard>
  </div>
</template>

<style scoped>

</style>
