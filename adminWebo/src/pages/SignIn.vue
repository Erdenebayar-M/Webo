<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ref, watch } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { useToast } from '@/components/ui/toast'
import { useRouter, RouterLink } from 'vue-router'
import { LoaderCircle, Eye, EyeOff } from 'lucide-vue-next'
import { FirebaseError } from 'firebase/app'

const auth = getAuth()
const { toast } = useToast()

const router = useRouter()

const email = ref('')
const password = ref('')

const loading = ref(false)

const errorMsg = ref({
  email: '',
  password: '',
  form: '',
})

const showPassword = ref(false)

watch(errorMsg.value, () => {
  setTimeout(() => {
    errorMsg.value.email = ''
    errorMsg.value.password = ''
    errorMsg.value.form = ''
  }, 1500)
})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/

const signin = async () => {
  loading.value = true
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    toast({
      description: 'Signed in successfully',
      class: 'bg-green-500 text-white',
    })
    router.push('/')
  } catch (error: unknown) {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/invalid-email':
          errorMsg.value.form = 'Invalid email address. Please enter a valid one.'
          break
        case 'auth/user-disabled':
          errorMsg.value.form = 'This account has been disabled. Please contact support.'
          break
        case 'auth/user-not-found':
          errorMsg.value.form = 'No account found with this email. Please sign up first.'
          break
        case 'auth/wrong-password':
          errorMsg.value.form = 'Incorrect password. Please try again.'
          break
        case 'auth/network-request-failed':
          errorMsg.value.form = 'Network error. Please check your connection.'
          break
        case 'auth/too-many-requests':
          errorMsg.value.form = 'Too many login attempts. Please try again later.'
          break
        case 'auth/internal-error':
          errorMsg.value.form = 'An internal error occurred. Please try again later.'
          break
        default:
          errorMsg.value.form = error.message || 'Login failed. Please try again.'
          break
      }
    }
  } finally {
    loading.value = false
  }
}

const handleSubmit = (e: Event) => {
  e.preventDefault()
  if (!email.value || !password.value) {
    errorMsg.value.form = 'Email or password is missing'
    return
  }
  if (!email.value.match(emailRegex)) {
    errorMsg.value.email = 'Please enter a valid email address.'
    return
  }

  if (!password.value.match(passwordRegex)) {
    errorMsg.value.password =
      'Password must be at least 6 characters long, with at least one letter and one number.'
    return
  }
  signin()
}
</script>

<template>
  <div class="w-screen h-screen flex justify-center items-center">
    <Card class="mx-auto max-w-sm bg-white/30 backdrop-blur-lg">
      <CardHeader>
        <CardTitle class="text-2xl"> Login </CardTitle>
        <CardDescription> Enter your email below to login to your account </CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit="handleSubmit">
          <div class="grid gap-4">
            <div class="grid gap-2">
              <Label for="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required v-model="email" />
              <p class="text-red-500 text-xs">{{ errorMsg.email }}</p>
            </div>
            <div class="grid gap-2 relative">
              <Label for="password">Password</Label>
              <div class="relative">
                <Input
                  id="password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  v-model="password"
                  placeholder="********"
                  class="pr-10"
                />
                <Button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute top-1/2 right-1 transform -translate-y-1/2"
                  variant="link"
                >
                  <template v-if="!showPassword">
                    <EyeOff class="w-5 h-5 text-gray-500" />
                  </template>
                  <template v-else>
                    <Eye class="w-5 h-5 text-gray-500" />
                  </template>
                </Button>
              </div>
              <p class="text-red-500 text-xs">{{ errorMsg.password }}</p>
            </div>
            <p class="text-red-500 text-xs">{{ errorMsg.form }}</p>
            <Button type="submit" class="w-full" :disabled="loading">
              <template v-if="loading">
                <LoaderCircle class="w-4 h-4 mr-2 animate-spin" />
              </template>
              Login
            </Button>
          </div>
        </form>
        <div class="mt-4 text-center text-sm">
          Don't have an account?
          <RouterLink to="/signup" class="underline">Sign up</RouterLink>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
