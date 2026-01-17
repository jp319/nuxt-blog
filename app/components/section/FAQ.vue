<script lang="ts" setup>
import type { MotionProps } from 'motion-v'
import { stagger } from 'motion-v'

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

const openIndex = ref<number | null>(0)

function toggleFaq(idx: number) {
  openIndex.value = openIndex.value === idx ? null : idx
}

const faqs = [
  {
    question: 'How often do you publish new articles?',
    answer: 'We publish new content weekly, covering topics in technology, design, and creativity. Subscribe to our newsletter to get notified when new posts go live.',
  },
  {
    question: 'Can I suggest a topic for a future post?',
    answer:
        'Absolutely! We love hearing from our readers. Send us your ideas through our contact form and we\'ll consider them for upcoming articles.',
  },
  {
    question: 'Do you accept guest posts?',
    answer:
        'Yes, we welcome guest contributions from writers with relevant expertise. Please review our submission guidelines and reach out with your pitch.',
  },
  {
    question: 'How can I subscribe to the blog?',
    answer:
        'You can subscribe via email newsletter or follow our RSS feed. Both options are free and you can unsubscribe at any time.',
  },
  {
    question: 'Can I share articles on social media?',
    answer:
        'Of course! We encourage sharing. Each article has social sharing buttons, or you can simply copy the link and share it with your network.',
  },
  {
    question: 'How do I leave a comment on a post?',
    answer:
        'Comments are open on all articles. Simply scroll to the bottom of any post and leave your thoughts. We moderate comments to keep discussions respectful.',
  },
]
</script>

<template>
  <Motion
    initial="initial"
    in-view="animate"
    :in-view-options="{ once: true }"
    as-child
    :variants="{
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          when: 'beforeChildren',
          delayChildren: stagger(0.08),
        },
      },
    }"
  >
    <UiContainer class="pb-16">
      <div
        class="
          py-16 text-center
          lg:py-24
        "
      >
        <Motion
          as="h2"
          :variants="childVariant"
          class="
            mt-2 mb-4 text-4xl font-bold
            lg:mt-3 lg:text-5xl
          "
        >
          Frequently Asked Questions
        </Motion>

        <Motion
          as="p"
          :variants="childVariant"
          class="
            text-muted-foreground mx-auto max-w-[800px] text-lg
            lg:text-xl
          "
        >
          Everything you need to know about the blog and how to get involved.
        </Motion>
      </div>
      <section class="mx-auto max-w-3xl space-y-4">
        <Motion
          v-for="(faq, idx) in faqs"
          :key="idx"
          :variants="childVariant"
        >
          <UiCard
            class="
              cursor-pointer gap-0 transition-all
              hover:shadow-md
            "
            :class="[openIndex === idx ? 'border-primary' : '']"
            @click="toggleFaq(idx)"
          >
            <UiCardHeader>
              <div class="flex items-center justify-between gap-4">
                <UiCardTitle class="text-lg">
                  {{ faq.question }}
                </UiCardTitle>
                <Icon
                  :name="openIndex === idx ? 'lucide:minus' : 'lucide:plus'"
                  class="text-primary h-5 w-5 shrink-0 transition-transform"
                />
              </div>
            </UiCardHeader>

            <AnimatePresence>
              <Motion
                v-if="openIndex === idx"
                :initial="{ opacity: 0, height: 0 }"
                :animate="{ opacity: 1, height: 'auto' }"
                :exit="{ height: 0, opacity: 0 }"
              >
                <UiCardContent class="mt-3">
                  <p class="text-muted-foreground">
                    {{ faq.answer }}
                  </p>
                </UiCardContent>
              </Motion>
            </AnimatePresence>
          </UiCard>
        </Motion>
      </section>

      <Motion as-child :variants="childVariant">
        <div class="mx-auto mt-16 max-w-2xl text-center">
          <p class="mb-4 text-lg font-semibold">
            Have another question?
          </p>
          <p class="text-muted-foreground mb-6">
            We'd love to hear from you. Reach out and we'll get back to you as soon as possible.
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            <UiButton>
              <Icon name="lucide:mail" class="mr-2 h-4 w-4" />
              Contact Us
            </UiButton>
            <UiButton variant="outline">
              <Icon name="lucide:twitter" class="mr-2 h-4 w-4" />
              Follow on X
            </UiButton>
          </div>
        </div>
      </Motion>
    </UiContainer>
  </Motion>
</template>
