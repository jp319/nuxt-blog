<script setup lang="ts">
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

function enableTransitions() {
  return typeof document !== 'undefined'
    && 'startViewTransition' in document
    && window.matchMedia('(prefers-reduced-motion: no-preference)').matches
}

async function toggleTheme(event: MouseEvent) {
  // Check if transitions are supported
  if (!enableTransitions()) {
    colorMode.preference = isDark.value ? 'light' : 'dark'
    return
  }

  const x = event.clientX
  const y = event.clientY

  // Calculate the radius needed to cover the entire viewport from click point
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  )

  // Store current theme before toggling
  const isCurrentlyDark = isDark.value

  // Start the view transition
  const transition = (document as any).startViewTransition(async () => {
    colorMode.preference = isCurrentlyDark ? 'light' : 'dark'
    await nextTick()
  })

  // Wait for the transition to be ready
  try {
    await transition.ready

    // Define the clip path animation
    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ]

    // Animate the clip path
    // When going to dark (isCurrentlyDark = false): reverse the animation to shrink
    // When going to light (isCurrentlyDark = true): expand normally
    document.documentElement.animate(
      {
        clipPath: isCurrentlyDark ? clipPath : [...clipPath].reverse(),
      },
      {
        duration: 400,
        easing: 'ease-in-out',
        pseudoElement: isCurrentlyDark
          ? '::view-transition-new(root)'
          : '::view-transition-old(root)',
      },
    )
  }
  catch (e) {
    // Transition was skipped or failed
    console.warn('View transition failed:', e)
  }
}
</script>

<template>
  <UiButton
    size="icon-sm"
    variant="ghost"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="toggleTheme"
  >
    <Icon :name="isDark ? 'lucide:sun' : 'lucide:moon'" />
  </UiButton>
</template>
