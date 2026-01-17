<script lang="ts" setup>
import type { DialogDescriptionProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { DialogDescription } from 'reka-ui'

const props = defineProps<
  DialogDescriptionProps & {
    /** Custom class(es) to add to the parent */
    class?: HTMLAttributes['class']
    /** The description text */
    description?: string
  }
>()
const forwarded = reactiveOmit(props, 'class', 'description')
const styles = tv({
  base: 'text-muted-foreground text-sm',
})
</script>

<template>
  <DialogDescription
    data-slot="dialog-description"
    :class="styles({ class: props.class })"
    v-bind="forwarded"
  >
    <slot>{{ description }}</slot>
  </DialogDescription>
</template>
