<script lang="ts" setup>
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import StyledTiptapEditor from '~/components/ui/StyledTiptapEditor.vue'

const schema = yup.object({
  title: yup.string().required('Title is required'),
  content: yup.string().min(10, 'Content must be at least 10 characters').required(),
})

const { handleSubmit, meta } = useForm({ validationSchema: schema })

const onSubmit = handleSubmit((values) => {
  console.log(values)
})

definePageMeta({
  layout: 'sidebar',
})
</script>

<template>
  <UiContainer
    class="
      py-4
      sm:py-6
    "
  >
    <!-- Header -->
    <div class="mb-8 flex items-center justify-between">
      <div class="space-y-1">
        <h1 class="text-2xl font-bold tracking-tight">
          Create New Post
        </h1>
      </div>
      <UiButton
        variant="outline"
        size="sm"
        as-child
      >
        <NuxtLink to="/posts" class="flex items-center gap-2">
          <Icon name="lucide:circle-x" class="size-4" />
          Cancel
        </NuxtLink>
      </UiButton>
    </div>

    <form @submit="onSubmit">
      <div
        class="
          grid gap-8
          lg:grid-cols-3
        "
      >
        <!-- Main Content -->
        <div
          class="
            space-y-6
            lg:col-span-2
          "
        >
          <UiCard>
            <UiCardHeader>
              <UiCardTitle class="flex items-center gap-2 text-base">
                <Icon name="lucide:file-text" class="size-4" />
                Post Details
              </UiCardTitle>
            </UiCardHeader>
            <UiCardContent class="space-y-4 pb-2">
              <UiVeeInput
                name="title"
                label="Title"
                placeholder="Enter a compelling title..."
                type="text"
                required
              />

              <StyledTiptapEditor
                name="content"
                label="Content"
                placeholder="Start writing your post..."
                required
              />
            </UiCardContent>
          </UiCard>
        </div>

        <!-- Sidebar Actions -->
        <div
          class="
            space-y-4
            lg:sticky lg:top-8 lg:self-start
          "
        >
          <!-- Publish Card -->
          <UiCard>
            <UiCardHeader>
              <UiCardTitle class="flex items-center gap-2 text-base">
                <Icon name="lucide:send" class="size-4" />
                Publish
              </UiCardTitle>
            </UiCardHeader>
            <UiCardContent class="space-y-3">
              <div
                class="
                  text-muted-foreground flex items-center justify-between
                  text-sm
                "
              >
                <span>Status</span>
                <UiBadge variant="secondary">
                  Draft
                </UiBadge>
              </div>
              <UiSeparator />
              <div class="flex flex-col gap-2">
                <UiButton
                  type="submit"
                  class="w-full"
                  :disabled="!meta.valid"
                >
                  <Icon name="lucide:upload-cloud" class="size-4" />
                  Publish Post
                </UiButton><UiButton
                  type="button"
                  variant="outline"
                  class="w-full"
                >
                  <Icon name="lucide:save" class="size-4" />
                  Save Draft
                </UiButton>
              </div>
            </UiCardContent>
          </UiCard>

          <!-- Quick Actions Card -->
          <UiCard>
            <UiCardHeader>
              <UiCardTitle class="flex items-center gap-2 text-base">
                <Icon name="lucide:zap" class="size-4" />
                Quick Actions
              </UiCardTitle>
            </UiCardHeader>
            <UiCardContent class="flex gap-2">
              <UiButton
                variant="ghost"
                size="sm"
                class="w-fit justify-start"
              >
                <Icon name="lucide:eye" class="size-4" />
                Preview Post
              </UiButton>
              <UiButton
                variant="ghost"
                size="sm"
                class="
                  text-destructive
                  hover:text-destructive
                  w-fit justify-start
                "
              >
                <Icon name="lucide:trash" class="size-4" />
                Discard Draft
              </UiButton>
            </UiCardContent>
          </UiCard>

          <!-- Tips Card -->
          <UiCard class="border-primary/20 bg-primary/5">
            <UiCardContent>
              <div class="flex gap-3">
                <Icon
                  name="lucide:lightbulb"
                  class="text-primary mt-0.5 size-4 shrink-0"
                />
                <div class="space-y-1">
                  <p class="text-sm font-medium">
                    Writing Tips
                  </p>
                  <p class="text-muted-foreground text-xs">
                    Use headings to structure your content and make it easier to read.
                  </p>
                </div>
              </div>
            </UiCardContent>
          </UiCard>
        </div>
      </div>
    </form>
  </UiContainer>
</template>
