<script lang="ts" setup>
import type { DialogTitleProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { DialogTitle } from 'reka-ui'

const props = defineProps<
  DialogTitleProps & {
    /** Custom class(es) to add to parent element */
    class?: HTMLAttributes['class']
    /** Title text */
    title?: string
  }
>()
const forwarded = reactiveOmit(props, 'class', 'title')
const styles = tv({
  base: 'text-foreground font-semibold',
})
</script>

<template>
  <DialogTitle
    data-slot="sheet-title"
    :class="styles({ class: props.class })"
    v-bind="forwarded"
  >
    <slot>{{ title }}</slot>
  </DialogTitle>
</template>
