<script lang="ts" setup>
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { Primitive } from 'reka-ui'

const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      /** Custom class(es) to add to parent element */
      class?: HTMLAttributes['class']
      /** Whether the skeleton is loading */
      loading?: boolean
    }
  >(),
  {
    as: 'div',
  },
)

const styles = tv({
  base: 'bg-muted animate-pulse rounded-md',
  variants: {
    loading: { true: 'cursor-wait', false: 'cursor-default' },
  },
})

const forwarded = reactiveOmit(props, 'class', 'loading')
</script>

<template>
  <Primitive
    data-slot="skeleton"
    :class="styles({ loading, class: props.class })"
    v-bind="forwarded"
  >
    <slot />
  </Primitive>
</template>
