import { toast } from 'vue-sonner'
import { useAuthStore } from '~~/stores/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  if (to.meta.groups?.includes('authenticated')) {
    const { user } = await useAuthStore()
    if (!user.value) {
      toast.warning(
        'You must be signed in to access that page.',
        {
          position: 'top-right',
          richColors: true,
        },
      )
      return navigateTo('/')
    }
  }
})
