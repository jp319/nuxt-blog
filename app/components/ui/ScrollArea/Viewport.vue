<script lang="ts" setup>
import type { ScrollAreaViewportProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { ScrollAreaViewport } from 'reka-ui'

const props = defineProps<
  ScrollAreaViewportProps & {
    /** Custom class(es) to add to the parent */
    class?: HTMLAttributes['class']
  }
>()
const forwarded = reactiveOmit(props, 'class')
const styles = tv({
  base: `
    focus-visible:ring-ring/50
    size-full rounded-[inherit] transition-[color,box-shadow] outline-none
    focus-visible:ring-[3px] focus-visible:outline-1
  `,
})
</script>

<template>
  <ScrollAreaViewport
    data-slot="scroll-area-viewport"
    v-bind="forwarded"
    :class="styles({ class: props.class })"
  >
    <slot />
  </ScrollAreaViewport>
</template>
