<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { reactive, ref, watch } from 'vue'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import { useToast } from '@/components/ui/toast'
import { useRouter } from 'vue-router'
import { LoaderCircle, Eye, EyeOff } from 'lucide-vue-next'
import { FirebaseError } from 'firebase/app'

const auth = getAuth()
const { toast } = useToast()

const router = useRouter()

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/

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

const register = async () => {
  loading.value = true
  try {
    await createUserWithEmailAndPassword(auth, form.email, form.password)
    toast({
      description: 'Signed up successfully',
      class: 'bg-green-500 text-white',
    })
    router.push('/signin')
  } catch (error: unknown) {
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMsg.value.form = 'This email is already associated with an account.'
          break
        case 'auth/invalid-email':
          errorMsg.value.form = 'Please enter a valid email address.'
          break
        case 'auth/operation-not-allowed':
          errorMsg.value.form = 'Email/password sign-up is disabled. Please contact support.'
          break
        case 'auth/weak-password':
          errorMsg.value.form =
            'Password must be at least 6 characters long and include a mix of letters and numbers.'
          break
        case 'auth/network-request-failed':
          errorMsg.value.form = 'Network error. Please check your connection.'
          break
        case 'auth/too-many-requests':
          errorMsg.value.form = 'Too many attempts. Please try again later.'
          break
        case 'auth/internal-error':
          errorMsg.value.form = 'An internal error occurred. Please try again later.'
          break
        case 'auth/user-disabled':
          errorMsg.value.form = 'This account has been disabled. Please contact support.'
          break
        case 'auth/quota-exceeded':
          errorMsg.value.form = 'Sign-up is temporarily unavailable. Please try again later.'
          break
        default:
          errorMsg.value.form = error.message || 'Sign-up failed.'
          break
      }
    }
  } finally {
    loading.value = false
  }
}

const handleSubmit = (e: Event) => {
  e.preventDefault()
  if (!form.email.match(emailRegex)) {
    errorMsg.value.email = 'Please enter a valid email address.'
    return
  }

  if (!form.password.match(passwordRegex)) {
    errorMsg.value.password =
      'Password must be at least 6 characters long, with at least one letter and one number.'
    return
  }
  register()
}
</script>

<template>
  <div class="w-screen h-screen flex justify-center items-center">
    <Card class="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle class="text-xl"> Sign Up </CardTitle>
        <CardDescription> Enter your information to create an account </CardDescription>
      </CardHeader>
      <CardContent>
        <form class="grid gap-4" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-2 gap-4">
            <div class="grid gap-2">
              <Label for="first-name">First name</Label>
              <Input id="first-name" placeholder="Max" required v-model="form.firstName" />
            </div>
            <div class="grid gap-2">
              <Label for="last-name">Last name</Label>
              <Input id="last-name" placeholder="Robinson" required v-model="form.lastName" />
            </div>
          </div>
          <div class="grid gap-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              v-model="form.email"
            />
            <p class="text-red-500 text-xs">{{ errorMsg.email }}</p>
          </div>
          <div class="grid gap-2 relative">
            <Label for="password">Password</Label>
            <div class="relative">
              <Input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                required
                v-model="form.password"
                placeholder="********"
                class="pr-10"
              />
              <Button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute top-1/2 right-2 transform -translate-y-1/2"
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
          <Button type="submit" class="w-full">
            <template v-if="loading"><LoaderCircle class="w-4 h-4 mr-2 animate-spin" /></template>
            Create an account
          </Button>
        </form>
        <div class="mt-4 text-center text-sm">
          Already have an account?
          <RouterLink to="/signin" class="underline"> Login </RouterLink>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
