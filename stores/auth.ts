import { createAuthClient } from 'better-auth/vue'

const authClient = createAuthClient()

export async function useAuthStore() {
  const session = ref<Awaited<ReturnType<typeof authClient.useSession>> | null>(null)

  session.value = await authClient.useSession(useFetch)

  const user = computed(() => session.value?.data?.user)
  const loading = computed(() => session.value?.isPending)

  async function signIn() {
    await authClient.signIn.social({
      provider: 'github',
      callbackURL: '/dashboard',
      errorCallbackURL: '/error',
    })
  }

  async function signOut() {
    await authClient.signOut()
    navigateTo('/')
  }

  return {
    user,
    loading,
    signIn,
    signOut,
  }
}
