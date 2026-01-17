<script setup lang="ts">
import type { MotionProps } from 'motion-v'
import { stagger } from 'motion-v'
import { AppData } from '~~/lib/app-data'

const parentVariant: MotionProps['variants'] = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      delayChildren: stagger(0.1),
    },
  },
}

const childVariant: MotionProps['variants'] = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
    },
  },
}

const imageVariant: MotionProps['variants'] = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
      delay: 0.2,
    },
  },
}
</script>

<template>
  <UiContainer>
    <Motion
      initial="initial"
      in-view="animate"
      :in-view-options="{ once: true }"
      as-child
      :variants="parentVariant"
    >
      <UiContainer
        class="
          relative py-16 text-center
          lg:py-24
        "
      >
        <Motion as-child :variants="childVariant">
          <UiBadge
            variant="secondary"
            class="
              px-3 py-1.5 text-sm font-normal
              lg:py-2
            "
          >
            <Icon class="mr-2 size-4" name="lucide:pen-line" />
            Welcome to {{ AppData.APP_NAME }}
          </UiBadge>
        </Motion>

        <Motion as-child :variants="childVariant">
          <h1
            class="
              mx-auto mt-7 mb-4 max-w-4xl text-4xl font-bold
              lg:mt-5 lg:mb-6 lg:text-5xl
              xl:text-6xl
            "
          >
            Stories, ideas, and insights worth sharing
          </h1>
        </Motion>

        <Motion as-child :variants="childVariant">
          <p
            class="
              text-muted-foreground mx-auto max-w-2xl text-lg
              lg:text-xl
            "
          >
            Explore articles on technology, design, and creativity. Discover fresh perspectives and
            join a community of curious readers.
          </p>
        </Motion>

        <Motion as-child :variants="childVariant">
          <div
            class="
              mt-8 flex flex-col items-center gap-3
              sm:flex-row sm:justify-center
              lg:mt-10
            "
          >
            <UiButton size="lg">
              <Icon name="lucide:library" />
              Browse Articles
            </UiButton>
            <UiButton size="lg" variant="outline">
              <Icon name="lucide:rss" />
              Subscribe
            </UiButton>
          </div>
        </Motion>

        <Motion as-child :variants="childVariant">
          <div
            class="
              mt-10 flex flex-wrap items-center justify-center gap-8
              lg:mt-16
            "
          >
            <div
              class="text-muted-foreground flex items-center gap-2 text-sm"
            >
              <Icon class="size-5 text-green-600" name="lucide:check-circle-2" />
              <span>New posts weekly</span>
            </div>
            <div
              class="text-muted-foreground flex items-center gap-2 text-sm"
            >
              <Icon class="size-5 text-green-600" name="lucide:check-circle-2" />
              <span>Free to read</span>
            </div>
            <div
              class="text-muted-foreground flex items-center gap-2 text-sm"
            >
              <Icon class="size-5 text-green-600" name="lucide:check-circle-2" />
              <span>No ads</span>
            </div>
          </div>
        </Motion>

        <Motion as-child :variants="imageVariant">
          <div
            class="
              bg-muted/30 mx-auto mt-12 max-w-5xl overflow-hidden rounded-xl
              border shadow-2xl
              lg:mt-16
            "
          >
            <img
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop"
              alt="Blog preview"
              class="h-full w-full object-cover"
              loading="eager"
              width="1200"
              height="675"
              :title="`${AppData.APP_NAME} blog preview`"
            >
          </div>
        </Motion>
      </UiContainer>
    </Motion>
  </UiContainer>
</template>

<style scoped>

</style>
