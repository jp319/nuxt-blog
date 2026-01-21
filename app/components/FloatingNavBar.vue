<script lang="ts" setup>
import { AppData } from '~~/lib/app-data'
import { useAuthStore } from '~~/stores/auth'

const appName = AppData.APP_NAME
const { user } = await useAuthStore()
</script>

<template>
  <div>
    <UiNavProvider>
      <UiNav intent="float">
        <UiNavStart>
          <NuxtLink
            class="flex items-center gap-x-2 text-base font-black"
            aria-label="Go to homepage"
            to="/"
          >
            <NuxtImg
              src="/assets/img/icon.png"
              class="
                size-6 rounded
                sm:size-5
              "
            />
            <span> {{ appName }} </span>
          </NuxtLink>
        </UiNavStart>
        <UiNavGap />
        <UiNavSection>
          <UiNavItem to="/">
            Home
          </UiNavItem>
          <UiNavItem class="@max-[768px]/nav-provider:hidden" to="/articles">
            Articles
          </UiNavItem>
          <UiNavItem class="@max-[768px]/nav-provider:hidden" to="/categories">
            Categories
          </UiNavItem>
          <UiNavItem to="/about">
            About
          </UiNavItem>
        </UiNavSection>
        <UiNavSpacer />
        <UiNavSection class="max-md:hidden">
          <UiButton
            variant="ghost"
            size="icon-sm"
            aria-label="Search articles"
          >
            <Icon name="lucide:search" />
          </UiButton>
          <UiButton
            variant="ghost"
            size="icon-sm"
            aria-label="Subscribe to RSS"
          >
            <Icon name="lucide:rss" />
          </UiButton>
          <UiButton
            v-if="user"
            variant="ghost"
            size="icon-sm"
            aria-label="Dashboard"
            as-child
          >
            <UiTooltip disable-closing-trigger>
              <UiTooltipTrigger as-child>
                <UiNavItem to="/dashboard">
                  <Icon name="lucide:gauge" />
                </UiNavItem>
              </UiTooltipTrigger>
              <UiTooltipContent>
                <p>Dashboard</p>
              </UiTooltipContent>
            </UiTooltip>
          </UiButton>
          <ModeToggle />
          <UiNavSeparator />
          <UserMenu
            v-if="user"
          />
          <AuthButton
            v-if="!user"
            icon-only
          />
        </UiNavSection>
      </UiNav>
      <UiNavMobile>
        <UiNavTrigger />
        <UiNavSpacer />
        <UiButton
          variant="ghost"
          size="icon-sm"
          aria-label="Search articles"
        >
          <Icon name="lucide:search" />
        </UiButton>
        <UiButton
          variant="ghost"
          size="icon-sm"
          aria-label="Subscribe to RSS"
        >
          <Icon name="lucide:rss" />
        </UiButton>
        <UiNavSeparator class="mr-2.5" />
        <UserMenu
          v-if="user"
        />
        <AuthButton
          v-if="!user"
        />
      </UiNavMobile>
    </UiNavProvider>
  </div>
</template>
