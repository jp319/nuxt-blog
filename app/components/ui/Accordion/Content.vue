<script lang="ts"></script>

<script lang="ts" setup>
import type { AccordionContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { AccordionContent } from 'reka-ui'

const props = defineProps<
  AccordionContentProps & {
    /** Custom class(es) to add to the parent */
    class?: HTMLAttributes['class']
    /** The content of the accordion */
    content?: any
  }
>()

const forwarded = reactiveOmit(props, 'class', 'content')

const styles = tv({
  base: `
    data-[state=closed]:animate-accordion-up
    data-[state=open]:animate-accordion-down
    overflow-hidden text-sm
  `,
})
</script>

<template>
  <AccordionContent
    data-slot="accordion-content"
    v-bind="forwarded"
    :class="styles({ class: props.class })"
  >
    <div class="pt-0 pb-4">
      <slot>{{ content }}</slot>
    </div>
  </AccordionContent>
</template>
