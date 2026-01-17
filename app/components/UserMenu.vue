<script setup lang="ts">

</script>

<template>
  <UiDropdownMenu>
    <UiDropdownMenuTrigger as-child>
      <UiButton variant="ghost" size="icon-sm">
        <UiAvatar>
          <UiAvatarImage src="https://behonbaker.com/icon.png" alt="Author" />
          <UiAvatarFallback>AU</UiAvatarFallback>
        </UiAvatar>
      </UiButton>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent class="w-52" align="end">
      <UiDropdownMenuLabel class="flex font-normal">
        <div class="flex flex-col space-y-1">
          <p class="text-sm leading-none font-medium">
            Your Name
          </p>
          <p class="text-muted-foreground text-xs leading-none">
            your@email.com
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
      />
    </UiDropdownMenuContent>
  </UiDropdownMenu>
</template>

<style scoped>

</style>
