<script lang="ts" setup>
import { AppData } from '~~/lib/app-data'

const route = useRoute()
const appName = AppData.APP_NAME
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
          <UiNavItem :to="route.path">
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
          <UiNavSeparator />
          <!-- <UserMenu /> -->
          <AuthButton icon-only />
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
        <!-- <UserMenu /> -->
        <AuthButton />
      </UiNavMobile>
    </UiNavProvider>
  </div>
</template>
