<script lang="ts" setup>
import type { DropdownMenuArrowProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { DropdownMenuArrow } from 'reka-ui'

const props = withDefaults(
  defineProps<
    DropdownMenuArrowProps & {
      /** Custom class(es) to add to the parent */
      class?: HTMLAttributes['class']
    }
  >(),
  {
    asChild: false,
    width: 10,
    height: 5,
  },
)
const forwarded = reactiveOmit(props, 'class')
const styles = tv({
  base: 'bg-muted rotate-45 border',
})
</script>

<template>
  <DropdownMenuArrow
    data-slot="dropdown-menu-arrow"
    v-bind="forwarded"
    :class="styles({ class: props.class })"
  />
</template>
