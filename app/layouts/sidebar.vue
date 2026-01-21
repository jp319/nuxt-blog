<script lang="ts" setup>
import { AppData } from '~~/lib/app-data'

const breadcrumbItems = [
  { label: 'Dashboard', link: '/dashboard' },
  { label: 'Posts', link: '/posts' },
]

const data = {
  navMain: [
    {
      title: 'Dashboard',
      url: '/dashboard',
      icon: 'lucide:layout-dashboard',
      isActive: true,
      items: [
        { title: 'Overview', url: '/dashboard' },
        { title: 'Analytics', url: '/dashboard/analytics' },
      ],
    },
    {
      title: 'Posts',
      url: '/posts',
      icon: 'lucide:file-text',
      items: [
        { title: 'All Posts', url: '/posts' },
        { title: 'Create New', url: '/posts/create' },
        { title: 'Drafts', url: '/posts/drafts' },
        { title: 'Scheduled', url: '/posts/scheduled' },
      ],
    },
    {
      title: 'Categories',
      url: '/categories',
      icon: 'lucide:folder',
      items: [
        { title: 'All Categories', url: '/categories' },
        { title: 'Add New', url: '/categories/create' },
      ],
    },
    {
      title: 'Tags',
      url: '/tags',
      icon: 'lucide:tag',
      items: [
        { title: 'All Tags', url: '/tags' },
        { title: 'Add New', url: '/tags/create' },
      ],
    },
    {
      title: 'Media',
      url: '/media',
      icon: 'lucide:image',
      items: [
        { title: 'Library', url: '/media' },
        { title: 'Upload', url: '/media/upload' },
      ],
    },
    {
      title: 'Comments',
      url: '/comments',
      icon: 'lucide:message-square',
      items: [
        { title: 'All Comments', url: '/comments' },
        { title: 'Pending', url: '/comments/pending' },
        { title: 'Spam', url: '/comments/spam' },
      ],
    },
    {
      title: 'Users',
      url: '/users',
      icon: 'lucide:users',
      items: [
        { title: 'All Users', url: '/users' },
        { title: 'Add New', url: '/users/create' },
        { title: 'Roles', url: '/users/roles' },
      ],
    },
    {
      title: 'Settings',
      url: '/settings',
      icon: 'lucide:settings',
      items: [
        { title: 'General', url: '/settings' },
        { title: 'Reading', url: '/settings/reading' },
        { title: 'SEO', url: '/settings/seo' },
        { title: 'Permalinks', url: '/settings/permalinks' },
      ],
    },
  ],
  quickLinks: [
    { name: 'View Blog', url: '/', icon: 'lucide:external-link' },
    { name: 'New Post', url: '/posts/create', icon: 'lucide:plus' },
    { name: 'Upload Media', url: '/media/upload', icon: 'lucide:upload' },
  ],
}

useSeoMeta({ title: 'Blog Dashboard' })

const sidebarOpen = useCookie<boolean>('sidebar-open', {
  default: () => true,
  watch: true,
})
</script>

<template>
  <UiSidebarProvider
    v-slot="{ isMobile }"
    :open="sidebarOpen"
    @update:open="val => (sidebarOpen = val)"
  >
    <UiSidebar collapsible="icon">
      <UiSidebarHeader>
        <UiSidebarMenu>
          <UiSidebarMenuItem>
            <UiSidebarMenuButton
              size="lg"
              class="
                data-[state=open]:bg-sidebar-accent
                data-[state=open]:text-sidebar-accent-foreground
                group-data-[collapsible=icon]:size-8!
                group-data-[collapsible=icon]:p-0!
              "
              as-child
            >
              <NuxtLink to="/dashboard">
                <div
                  class="
                    bg-sidebar-primary text-sidebar-primary-foreground flex
                    aspect-square size-8 items-center justify-center rounded-lg
                  "
                >
                  <NuxtImg
                    src="/assets/img/icon.png"
                    alt="Blog Logo"
                    class="size-8 rounded object-contain"
                  />
                </div>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <p class="font-bold">
                    {{ AppData.APP_NAME }}
                  </p>
                  <p class="text-muted-foreground text-xs">
                    Blog Admin
                  </p>
                </div>
              </NuxtLink>
            </UiSidebarMenuButton>
          </UiSidebarMenuItem>
        </UiSidebarMenu>
      </UiSidebarHeader>

      <UiSidebarContent>
        <UiSidebarGroup>
          <UiSidebarGroupLabel label="Content Management" />
          <UiSidebarMenu>
            <UiCollapsible
              v-for="(item, index) in data.navMain"
              :key="index"
              v-slot="{ open }"
              as-child
              :default-open="item.isActive || item.items?.some(sub => sub.url === $route.path)"
            >
              <UiSidebarMenuItem>
                <UiCollapsibleTrigger as-child>
                  <UiSidebarMenuButton
                    :tooltip="item.title"
                    :is-active="item.items?.some(sub => sub.url === $route.path)"
                  >
                    <Icon mode="svg" :name="item.icon" />
                    <span>{{ item.title }}</span>
                    <Icon
                      mode="svg"
                      name="lucide:chevron-right"
                      class="ml-auto transition-transform duration-200"
                      :class="[open && `rotate-90`]"
                    />
                  </UiSidebarMenuButton>
                </UiCollapsibleTrigger>
                <UiCollapsibleContent>
                  <UiSidebarMenuSub>
                    <UiSidebarMenuSubItem v-for="subItem in item.items" :key="subItem.title">
                      <UiSidebarMenuSubButton as-child :is-active="subItem.url === $route.path">
                        <NuxtLink :to="subItem.url">
                          <span>{{ subItem.title }}</span>
                        </NuxtLink>
                      </UiSidebarMenuSubButton>
                    </UiSidebarMenuSubItem>
                  </UiSidebarMenuSub>
                </UiCollapsibleContent>
              </UiSidebarMenuItem>
            </UiCollapsible>
          </UiSidebarMenu>
        </UiSidebarGroup>

        <UiSidebarGroup class="group-data-[collapsible=icon]:hidden">
          <UiSidebarGroupLabel label="Quick Links" />
          <UiSidebarMenu>
            <UiSidebarMenuItem v-for="item in data.quickLinks" :key="item.name">
              <UiSidebarMenuButton as-child>
                <NuxtLink :to="item.url">
                  <Icon mode="svg" :name="item.icon" />
                  <span>{{ item.name }}</span>
                </NuxtLink>
              </UiSidebarMenuButton>
            </UiSidebarMenuItem>
          </UiSidebarMenu>
        </UiSidebarGroup>
      </UiSidebarContent>

      <UiSidebarRail />

      <UiSidebarFooter>
        <UiSidebarMenu>
          <UiSidebarMenuItem>
            <UserMenu is-sidebar :is-mobile="isMobile" />
          </UiSidebarMenuItem>
        </UiSidebarMenu>
      </UiSidebarFooter>
    </UiSidebar>

    <UiSidebarInset>
      <UiNavbar
        sticky
        class="flex h-16 shrink-0 items-center gap-2 border-b px-4"
      >
        <UiSidebarTrigger class="-ml-1" />
        <UiDivider orientation="vertical" class="mr-2 h-4 w-px" />
        <UiBreadcrumbs :items="breadcrumbItems" />
      </UiNavbar>
      <div class="p-4">
        <slot />
      </div>
    </UiSidebarInset>
  </UiSidebarProvider>
</template>
