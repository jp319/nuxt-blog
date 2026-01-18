<script setup lang="ts">
import { useAuthStore } from '~~/stores/auth'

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
      <UiButton variant="ghost" size="icon-sm">
        <UiAvatar>
          <UiAvatarImage :src="user?.image ?? ''" alt="Author" />
          <UiAvatarFallback>{{ initials(user?.name) }}</UiAvatarFallback>
        </UiAvatar>
      </UiButton>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent class="w-52" align="end">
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
