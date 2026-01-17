<script setup lang="ts">
import { bool, object, string } from 'yup'

const props = withDefaults(defineProps<{
  iconOnly?: boolean
}>(), {
  iconOnly: false,
})

const { handleSubmit, isSubmitting } = useForm({
  name: 'dialog-sign-in',
  validationSchema: toTypedSchema(
    object({
      email: string().label('Email').email().required(),
      password: string().label('Password').required().min(8).max(50),
      rememberMe: bool().label('Remember me').optional().default(true),
    }),
  ),
})

const open = defineModel<boolean>({ default: false })

const submit = handleSubmit(async () => {
  try {
    useSonner.success('You have successfully signed in', {
      description: `Welcome back!`,
    })
    open.value = false
  }
  catch (error: any) {
    useSonner.error('An error occurred while signing in', {
      description: error.message,
    })
  }
})
</script>

<template>
  <div>
    <div class="flex justify-center">
      <UiDialog v-model:open="open">
        <UiTooltip disable-closing-trigger>
          <UiTooltipTrigger as-child>
            <UiDialogTrigger as-child>
              <UiButton
                variant="ghost"
                type="button"
                class="flex items-center"
                size="icon-sm"
                aria-label="Login"
              >
                <Icon name="lucide:log-in" />
                <span v-if="!props.iconOnly" class="ml-2">Login</span>
              </UiButton>
            </UiDialogTrigger>
          </UiTooltipTrigger>
          <UiTooltipContent>
            <p>Login</p>
          </UiTooltipContent>
        </UiTooltip>
        <UiDialogContent class="max-w-100 gap-4">
          <div class="flex flex-col items-center gap-4">
            <UiFancyIcon circle>
              <Icon name="lucide:user" mode="svg" />
            </UiFancyIcon>
            <UiDialogHeader class="mb-6">
              <UiDialogTitle class="sm:text-center">
                Welcome back
              </UiDialogTitle>
              <UiDialogDescription class="sm:text-center">
                Enter your credentials to login to your account.
              </UiDialogDescription>
            </UiDialogHeader>
          </div>

          <form @submit="submit">
            <fieldset :disabled="isSubmitting" class="grid grid-cols-1 gap-4">
              <UiVeeInput
                label="Email"
                placeholder="hi@mycompany.com"
                name="email"
                type="email"
                required
              />
              <UiVeeInput
                label="Password"
                placeholder="Enter your password"
                name="password"
                type="password"
                required
              />
              <div class="flex items-center justify-between py-2">
                <UiVeeCheckbox name="rememberMe" label="Remember me" />
                <NuxtLink
                  class="text-sm underline underline-offset-2"
                  to="#"
                >
                  Forgot password?
                </NuxtLink>
              </div>
              <UiButton
                type="submit"
                class="w-full"
                text="Sign in"
              />
              <UiDivider label="Or" />
              <GithubAuthButton />
            </fieldset>
          </form>
          <p class="text-muted-foreground text-center text-xs">
            By logging in, you agree to our
            <a
              class="
                underline
                hover:no-underline
              "
              href="#"
            >Terms</a>.
          </p>
        </UiDialogContent>
      </UiDialog>
    </div>
  </div>
</template>

<style scoped>

</style>
