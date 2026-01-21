<script lang="ts" setup>
import Image from '@tiptap/extension-image'
import { Dropcursor, Placeholder } from '@tiptap/extensions'
import StarterKit from '@tiptap/starter-kit'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import CodeBlockShiki from 'tiptap-extension-code-block-shiki'
import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'

const props = withDefaults(defineProps<{
  name: string
  label?: string
  placeholder?: string
  required?: boolean
}>(), {
  placeholder: 'Write something...',
  required: false,
})

const { value, errorMessage } = useField<string>(() => props.name)

const editor = useEditor({
  content: value.value || '',
  extensions: [
    StarterKit.configure({ codeBlock: false }),
    CodeBlockShiki.configure({
      defaultTheme: 'tokyo-night',
    }),
    Placeholder.configure({
      placeholder: props.placeholder,
    }),
    Image,
    Dropcursor,
  ],
  editorProps: {
    attributes: {
      class:
          'min-h-[300px] focus:outline-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:my-3 prose-ul:my-3 prose-li:my-1',
    },
  },
  onUpdate: ({ editor }) => {
    value.value = editor.getHTML()
  },
})

const imageUrlSchema = yup.object({
  url: yup.string().url('Please enter a valid URL').required('Image URL is required'),
})

const { handleSubmit, meta, resetForm } = useForm({ validationSchema: imageUrlSchema })

const addImage = handleSubmit((values) => {
  const url = values.url
  if (url !== '' && editor.value) {
    editor.value.chain().focus().setImage({ src: url }).run()
    resetForm()
  }
})

// Sync external value changes to editor
watch(value, (newValue) => {
  if (editor.value && editor.value.getHTML() !== newValue) {
    editor.value.commands.setContent(newValue || '')
  }
})

onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<template>
  <div class="flex flex-col gap-2">
    <UiLabel
      v-if="label"
      :for="name"
      :class="[errorMessage && 'text-destructive']"
    >
      <span>{{ label }} <span v-if="required" class="text-destructive">*</span></span>
    </UiLabel>

    <div
      v-if="editor"
      class="
        dark:bg-input/30
        border-input
        focus-within:border-ring focus-within:ring-ring/50
        relative rounded-lg border bg-transparent transition-[color,box-shadow]
        focus-within:ring-[3px]
      "
      :class="[
        errorMessage
          ? `
            border-destructive
            focus-within:ring-destructive/20
            dark:focus-within:ring-destructive/40
          `
          : '',
      ]"
    >
      <!-- Toolbar -->
      <div class="bg-muted/30 flex flex-wrap items-center gap-2 border-b p-2">
        <!-- Text Formatting Group -->
        <div class="flex items-center gap-0.5">
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('bold')"
                @click="editor.chain().focus().toggleBold().run()"
              >
                <Icon name="lucide:bold" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Bold</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('italic')"
                @click="editor.chain().focus().toggleItalic().run()"
              >
                <Icon name="lucide:italic" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Italic</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('strike')"
                @click="editor.chain().focus().toggleStrike().run()"
              >
                <Icon name="lucide:strikethrough" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Strike</UiTooltipContent>
          </UiTooltip>
        </div>

        <UiSeparator orientation="vertical" class="h-6" />

        <!-- Heading Group -->
        <div class="flex items-center gap-0.5">
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('heading', { level: 1 })"
                @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
              >
                <Icon name="lucide:heading-1" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Heading 1</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('heading', { level: 2 })"
                @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
              >
                <Icon name="lucide:heading-2" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Heading 2</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('heading', { level: 3 })"
                @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
              >
                <Icon name="lucide:heading-3" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Heading 3</UiTooltipContent>
          </UiTooltip>
        </div>

        <UiSeparator orientation="vertical" class="h-6" />

        <!-- List Group -->
        <div class="flex items-center gap-0.5">
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('bulletList')"
                @click="editor.chain().focus().toggleBulletList().run()"
              >
                <Icon name="lucide:list" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Bullet List</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('orderedList')"
                @click="editor.chain().focus().toggleOrderedList().run()"
              >
                <Icon name="lucide:list-ordered" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Ordered List</UiTooltipContent>
          </UiTooltip>
        </div>

        <UiSeparator orientation="vertical" class="h-6" />

        <!-- Block Group -->
        <div class="flex items-center gap-0.5">
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('codeBlock')"
                @click="editor.chain().focus().toggleCodeBlock().run()"
              >
                <Icon name="lucide:code" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Code Block</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiToggle
                size="sm"
                :pressed="editor.isActive('blockquote')"
                @click="editor.chain().focus().toggleBlockquote().run()"
              >
                <Icon name="lucide:quote" class="size-4" />
              </UiToggle>
            </UiTooltipTrigger>
            <UiTooltipContent>Blockquote</UiTooltipContent>
          </UiTooltip>
        </div>

        <UiSeparator orientation="vertical" class="h-6" />

        <!-- Media Group -->
        <div class="flex items-center gap-0.5">
          <UiDropdownMenu>
            <UiDropdownMenuTrigger as-child>
              <UiButton as-child variant="ghost">
                <UiTooltip>
                  <UiTooltipTrigger as-child>
                    <UiToggle
                      size="sm"
                    >
                      <Icon name="lucide:image" class="size-4" />
                    </UiToggle>
                  </UiTooltipTrigger>
                  <UiTooltipContent>Add Image</UiTooltipContent>
                </UiTooltip>
              </UiButton>
            </UiDropdownMenuTrigger>
            <UiDropdownMenuContent class="w-56 p-4">
              <form @submit="addImage">
                <UiVeeInput
                  name="url"
                  icon="lucide:link"
                  label="Image URL"
                  placeholder="https://example.com/image.jpg"
                  type="url"
                />
                <UiButton
                  type="submit"
                  class="mt-4 w-full"
                  :disabled="!meta.valid"
                >
                  <Icon name="lucide:plus-circle" class="size-4" />
                  Add Image
                </UiButton>
              </form>
            </UiDropdownMenuContent>
          </UiDropdownMenu>
        </div>

        <UiSeparator orientation="vertical" class="h-6" />

        <!-- Actions Group -->
        <div class="flex items-center gap-0.5">
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiButton
                size="icon-sm"
                variant="ghost"
                :disabled="!editor.can().undo()"
                @click="editor.chain().focus().undo().run()"
              >
                <Icon name="lucide:undo" class="size-4" />
              </UiButton>
            </UiTooltipTrigger>
            <UiTooltipContent>Undo</UiTooltipContent>
          </UiTooltip>
          <UiTooltip>
            <UiTooltipTrigger as-child>
              <UiButton
                size="icon-sm"
                variant="ghost"
                :disabled="!editor.can().redo()"
                @click="editor.chain().focus().redo().run()"
              >
                <Icon name="lucide:redo" class="size-4" />
              </UiButton>
            </UiTooltipTrigger>
            <UiTooltipContent>Redo</UiTooltipContent>
          </UiTooltip>
        </div>
      </div>

      <!-- Editor Content -->
      <EditorContent
        :editor="editor"
        class="
          prose
          dark:prose-invert
          prose-sm max-w-none bg-transparent p-4
        "
      />
    </div>

    <p v-if="errorMessage" class="text-destructive text-sm">
      {{ errorMessage }}
    </p>
  </div>
</template>

<style scoped>
:deep(.ProseMirror) {
  outline: none;
}

:deep(.ProseMirror pre) {
  background: transparent;
  border-radius: 0.5rem;
  color: hsl(var(--foreground));
  font-family: 'JetBrainsMono', monospace;
  padding: 0.75rem 1rem;
}

:deep(.ProseMirror code) {
  background: transparent;
  border-radius: 0.25rem;
  color: hsl(var(--foreground));
  font-size: 0.9rem;
  padding: 0.25em 0.4em;
}

:deep(.ProseMirror pre code) {
  background: none;
  color: inherit;
  font-size: inherit;
  padding: 0;
}

:deep(.ProseMirror blockquote) {
  border-left: 3px solid hsl(var(--border));
  padding-left: 1rem;
  color: hsl(var(--muted-foreground));
}

:deep(p.is-editor-empty:first-child::before) {
  color: color-mix(in oklab, var(--muted-foreground) 70%, transparent);
  content: attr(data-placeholder);
  float: left;
  height: 0;
  pointer-events: none;
  font-size: var(--text-sm);
  line-height: var(--leading-normal, var(--text-sm--line-height));
}
</style>
