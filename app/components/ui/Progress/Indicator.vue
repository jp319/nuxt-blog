<script lang="ts" setup>
import type { ProgressIndicatorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { ProgressIndicator } from 'reka-ui'

const props = defineProps<
  ProgressIndicatorProps & {
    /** Custom class(es) to add to the parent */
    class?: HTMLAttributes['class']
  }
>()
const forwarded = reactiveOmit(props, 'class')
const styles = tv({
  base: 'bg-primary h-full w-full flex-1 rounded-full transition-all',
})
</script>

<template>
  <ProgressIndicator
    data-slot="progress-indicator"
    v-bind="forwarded"
    :class="styles({ class: props.class })"
  >
    <slot />
  </ProgressIndicator>
</template>
