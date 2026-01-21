<script setup lang="ts">
import type { DropdownMenuContentProps } from 'reka-ui'
import { useAuthStore } from '~~/stores/auth'

const props = withDefaults(defineProps<{
  isSidebar?: boolean
  isMobile?: boolean
}>(), {
  isSidebar: false,
  isMobile: false,
})

const side = ref<DropdownMenuContentProps['side']>(props.isMobile ? 'bottom' : 'right')

if (!props.isSidebar) {
  side.value = 'bottom'
}

const { user, signOut } = await useAuthStore()
function initials(name: string | undefined): string {
  if (!name)
    return ''
  const names = name.split(' ')
  const initials = names.map(n => n.charAt(0).toUpperCase())
  return initials.slice(0, 2).join('')
}
</script>

<template>
  <UiDropdownMenu>
    <UiDropdownMenuTrigger as-child>
      <UiButton
        v-if="!props.isSidebar"
        variant="ghost"
        size="icon-sm"
      >
        <UiAvatar>
          <UiAvatarImage :src="user?.image ?? ''" :alt="user?.name" />
          <UiAvatarFallback>{{ initials(user?.name) }}</UiAvatarFallback>
        </UiAvatar>
      </UiButton>
      <UiSidebarMenuButton
        v-if="props.isSidebar"
        size="lg"
        class="
          data-[state=open]:bg-sidebar-accent
          data-[state=open]:text-sidebar-accent-foreground
        "
      >
        <UiAvatar class="size-8 rounded-lg">
          <UiAvatarImage :src="user?.image ?? ''" :alt="user?.name" />
          <UiAvatarFallback class="rounded-lg">
            {{ initials(user?.name) }}
          </UiAvatarFallback>
        </UiAvatar>
        <div class="grid flex-1 text-left text-sm leading-tight">
          <span class="truncate font-semibold">{{ user?.name }}</span>
          <span class="truncate text-xs">{{ user?.email }}</span>
        </div>
        <Icon name="lucide:chevrons-up-down" class="ml-auto size-4" />
      </UiSidebarMenuButton>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent
      :class="{
        'w-52': !props.isSidebar,
        'w-(--reka-dropdown-menu-trigger-width) min-w-56 rounded-lg': props.isSidebar,
      }"
      align="end"
      :side="side"
      :side-offset="props.isSidebar ? 4 : 0"
    >
      <UiDropdownMenuLabel class="flex font-normal">
        <div class="flex flex-col space-y-1">
          <p class="text-sm leading-none font-medium">
            {{ user?.name }}
          </p>
          <p class="text-muted-foreground text-xs leading-none">
            {{ user?.email }}
          </p>
        </div>
      </UiDropdownMenuLabel>
      <UiDropdownMenuSeparator />
      <UiDropdownMenuGroup>
        <UiDropdownMenuItem title="Profile" shortcut="⇧⌘P" />
        <UiDropdownMenuItem title="Reading List" shortcut="⌘L" />
        <UiDropdownMenuItem title="Settings" shortcut="⌘S" />
      </UiDropdownMenuGroup>
      <UiDropdownMenuSeparator />
      <UiDropdownMenuItem title="Help" shortcut="?" />
      <UiDropdownMenuSeparator />
      <UiDropdownMenuItem
        title="Log out"
        shortcut="⇧⌘Q"
        variant="destructive"
        @click="signOut"
      />
    </UiDropdownMenuContent>
  </UiDropdownMenu>
</template>

<style scoped>

</style>
