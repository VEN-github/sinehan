<template>
  <div
    class="custom-bg-img relative grid h-full place-content-center bg-contain bg-fixed bg-center px-3 py-8 xs:h-svh xs:py-0 sm:px-0"
  >
    <div class="absolute inset-0 w-full bg-custom-bg/85"></div>
    <AppLogo class="z-10 mx-auto mb-5" />
    <Card class="z-10 mx-auto max-w-sm bg-custom-foreground">
      <CardHeader>
        <CardTitle class="text-2xl text-custom-bg">Login</CardTitle>
        <CardDescription class="text-custom-bg">
          Enter your email below to login to your account
        </CardDescription>
        <Alert class="mt-3 border-0 bg-sky-100">
          <AlertDescription>
            <div class="text-sm">
              <p><span>Email: </span><span class="font-semibold">demo@demo.com</span></p>
              <p><span>Password: </span><span class="font-semibold">password</span></p>
            </div>
          </AlertDescription>
        </Alert>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="login">
          <Transition name="fade" mode="out-in">
            <Alert v-if="errorMessage" variant="destructive" class="mb-4 border-0 bg-red-50">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {{ errorMessage }}
              </AlertDescription>
            </Alert>
          </Transition>
          <div class="grid gap-4">
            <div class="grid gap-2">
              <Label for="email" class="text-custom-bg">Email</Label>
              <Input
                id="email"
                v-model.trim="models.email"
                type="email"
                placeholder="m@example.com"
                class="text-custom-bg"
                required
              />
            </div>
            <div class="grid gap-2">
              <Label for="password" class="text-custom-bg">Password</Label>
              <div class="relative w-full">
                <Input
                  id="password"
                  v-model="models.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="pr-10 text-custom-bg"
                  required
                />
                <span
                  role="button"
                  class="absolute inset-y-0 end-0 flex items-center justify-center px-3"
                  @click="showPassword = !showPassword"
                >
                  <IconEyeOff v-if="!showPassword" class="size-4 text-muted-foreground" />
                  <IconEye v-else class="size-4 text-muted-foreground" />
                </span>
              </div>
            </div>
            <Button
              type="submit"
              class="w-full bg-custom-primary text-custom-foreground hover:bg-custom-primary/80"
              :disabled="isLoading"
            >
              <IconLoaderCircle v-if="isLoading" class="mr-1.5 animate-spin" :size="18" />
              {{ isLoading ? 'Logging in...' : 'Login' }}
            </Button>
          </div>
        </form>
        <div class="mt-1.5 text-center text-xs text-custom-accent">
          This website is for demo purposes only. <br />
          Not for commercial use.
        </div>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { FirebaseError } from 'firebase/app'
import { signInWithEmailAndPassword } from 'firebase/auth'

const auth = useFirebaseAuth()
const router = useRouter()
const models = reactive({
  email: '',
  password: ''
})
const showPassword = ref<boolean>(false)
const isLoading = ref<boolean>(false)
const errorMessage = ref<string | null>(null)
let timeout: ReturnType<typeof setTimeout>

async function login() {
  isLoading.value = true
  try {
    clearTimeout(timeout)
    errorMessage.value = null
    if (!auth) {
      throw new Error('Firebase Auth is only available in the browser.')
    }

    await signInWithEmailAndPassword(auth, models.email, models.password)
    router.go(0)
  } catch (error) {
    isLoading.value = false
    errorMessage.value = 'An unknown error occurred.'

    if (error instanceof FirebaseError) {
      if (error.code === 'auth/invalid-credential') {
        errorMessage.value = 'Email or password is incorrect.'
      } else if (error.code === 'auth/user-not-found') {
        errorMessage.value = 'User not found.'
      } else {
        errorMessage.value = error.message
      }
    } else if (error instanceof Error) {
      errorMessage.value = error.message
    }

    clearErrorMessage()
  }
}

function clearErrorMessage() {
  timeout = setTimeout(() => {
    errorMessage.value = null
  }, 3000)
}
</script>
