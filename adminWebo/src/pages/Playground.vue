<template>
  <div class="flex flex-col">
    <header class="sticky top-0 z-10 flex h-[57px] items-center gap-1 border-b bg-background px-4">
      <h1 class="text-xl font-semibold">Playground</h1>

      <Button variant="outline" size="sm" class="ml-auto gap-1.5 text-sm" @click="handleSignOut">
        <template v-if="!loading"><LogOut class="h-4 w-4" /></template>
        <template v-else><LoaderCircle class="w-4 h-4 animate-spin" /></template>
        Sign Out
      </Button>
    </header>
    <main class="grid flex-1 gap-4 overflow-auto p-4 md:grid-cols-2 lg:grid-cols-3">
      <div class="relative hidden flex-col items-start gap-8 md:flex">
        <StyleSelect
          :selected-template="selectedOptions.template"
          :selected-color="selectedOptions.colors"
          @update:selected-template="handleTemplateChange"
          @update:selected-color="handleColorChange"
        />
      </div>
      <div
        class="relative flex h-full min-h-[50vh] flex-col rounded-xl bg-muted/50 p-4 lg:col-span-2"
      >
        <Badge variant="outline" class="absolute right-3 top-3"> Output </Badge>
        <div class="flex-1" />
        <div
          class="relative overflow-hidden rounded-lg border bg-background focus-within:ring-1 focus-within:ring-ring"
        >
          <component
            :is="currentTemplate"
            :selected-color="selectedOptions.colors"
            class="border rounded p-4"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Badge from '@/components/ui/badge/Badge.vue'
import StyleSelect from '@/layouts/StyleSelect/StyleSelect.vue'
import Button from '@/components/ui/button/Button.vue'
import Template1 from '@/layouts/Templates/Template1.vue'
import Template2 from '@/layouts/Templates/Template2.vue'
import Template3 from '@/layouts/Templates/Template3.vue'
import { LogOut, LoaderCircle } from 'lucide-vue-next'
import { signOut, getAuth } from 'firebase/auth'
import { reactive, computed, ref, watch } from 'vue'
import { useToast } from '@/components/ui/toast'
import { useRouter } from 'vue-router'
import { storeTemplateValues } from '@/service'
import { isSubmitted } from '@/lib/utils'

const auth = getAuth()

const { toast } = useToast()

const loading = ref(false)

const router = useRouter()

const selectedOptions = reactive({
  template: '',
  colors: {
    primary: '',
    secondary: '',
    tertiary: '',
    font: '',
    background: '',
  },
})
watch(isSubmitted, () => {
  if (isSubmitted.submitted === true) storeTemplateValues(selectedOptions)
})

const currentTemplate = computed(() => {
  if (selectedOptions.template === 'template1') return Template1
  if (selectedOptions.template === 'template2') return Template2
  return Template3
})

const handleTemplateChange = (newTemplate: string) => {
  selectedOptions.template = newTemplate
}

const handleColorChange = (newColor: Record<string, string>) => {
  Object.keys(newColor).forEach((key) => {
    selectedOptions.colors[key as keyof typeof selectedOptions.colors] = newColor[key]
  })
}

const handleSignOut = () => {
  loading.value = true
  try {
    signOut(auth)
    router.push('/signin')
    toast({
      description: 'Signed out successfully',
      class: 'bg-green-500 text-white',
    })
  } catch (error) {
    console.log(error)
  } finally {
    loading.value = false
  }
}
</script>
