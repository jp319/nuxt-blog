<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="card"
    :class="
      cn(
        'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border-none py-6 shadow-2xl ring-4 ring-neutral-200/80 dark:ring-neutral-800',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
