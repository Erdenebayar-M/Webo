<script setup lang="ts">
// import TheWelcome from '../components/TheWelcome.vue'
import Template1 from '@/layouts/templates/Template1.vue'
import Template2 from '@/layouts/templates/Template2.vue'
import Template3 from '@/layouts/templates/Template3.vue'
import { getTemplateValues } from '@/service'
import type { TemplateValues } from '@/types/TemplateValues'
import { reactive, computed } from 'vue'

const templateValues = reactive<TemplateValues>({
  template: '',
  colors: {
    primary: '',
    secondary: '',
    tertiary: '',
    font: '',
    background: '',
  },
})

// Dynamically select the component to render
const currentTemplate = computed(() => {
  if (templateValues.template === 'template1') return Template1
  if (templateValues.template === 'template2') return Template2
  return Template3
})

const retriveTextContent = async () => {
  const response = await getTemplateValues()
  templateValues.template = response?.template
  templateValues.colors = response?.colors
}

retriveTextContent()
</script>

<template>
  <main>
    <!-- <TheWelcome /> -->
    <component :is="currentTemplate" :template-value="templateValues" />
  </main>
</template>
