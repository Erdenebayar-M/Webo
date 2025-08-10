<template>
  <div :style="{ background: templateValue.colors.background }" class="min-h-screen">
    <!-- Header Section -->
    <header
      :style="{ background: templateValue.colors.primary }"
      class="shadow-lg sticky top-0 z-50"
    >
      <nav
        class="container mx-auto flex justify-between items-center py-4 px-6"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <!-- Logo -->
        <div class="text-2xl font-extrabold tracking-wide">
          <div class="hover:opacity-90">
            {{ textContent.logo }}
          </div>
        </div>

        <!-- Navigation -->
        <ul class="hidden lg:flex space-x-8">
          <li v-for="(link, index) in textContent.navLinks" :key="index">
            <div>
              {{ link.item }}
            </div>
          </li>
        </ul>

        <!-- CTA -->
        <div
          :style="{ background: templateValue.colors.secondary, color: templateValue.colors.font }"
          class="px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90"
        >
          <span :style="getCustomStyle(templateValue.colors.font)">{{
            textContent.navButton
          }}</span>
        </div>
      </nav>
    </header>

    <!-- Hero Section -->
    <section
      :style="{
        background: getBackgroundColor(
          templateValue.colors.primary,
          templateValue.colors.secondary,
        ),
        color: templateValue.colors.font,
      }"
      class="py-20"
      id="hero"
    >
      <div
        class="container flex flex-col items-center mx-auto px-6 text-center"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <h1 class="text-5xl font-extrabold leading-tight mb-6">
          {{ textContent.heroTitle }}
        </h1>
        <p class="text-lg mb-8">
          {{ textContent.heroDescription }}
        </p>
        <div
          :style="{ background: templateValue.colors.secondary, color: templateValue.colors.font }"
          class="w-fit px-8 py-3 rounded-full text-lg shadow-md hover:opacity-90"
        >
          <span :style="getCustomStyle(templateValue.colors.font)">{{
            textContent.heroButton
          }}</span>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-16" :style="{ background: templateValue.colors.background }" id="about">
      <div
        class="container flex-col items-center justify-center mx-auto px-6 text-center"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <h2 class="text-3xl font-bold mb-6">
          {{ textContent.advantage.title }}
        </h2>
        <p class="text-lg mb-8">
          {{ textContent.advantage.description }}
        </p>
        <!-- <DropImage v-model:image-src="textContent.advantage.image" /> -->
        <div class="flex items-center justify-center">
          <Image
            :alt="textContent.advantage.description"
            :src="textContent.advantage.image"
            class="aspect-video"
          />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16" id="features">
      <div class="container mx-auto px-6" :style="getCustomStyle(templateValue.colors.font)">
        <h2 class="text-3xl font-bold text-center mb-8">
          {{ textContent.features.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Feature Cards -->
          <div
            v-for="(feature, index) in textContent.features.features"
            :key="index"
            class="p-8 rounded shadow-md text-center"
            :style="{ background: templateValue.colors.secondary }"
          >
            <i class="fas fa-bolt text-4xl mb-4"></i>
            <h3 class="text-xl font-semibold">
              {{ feature.title }}
            </h3>
            <p class="mt-2">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer Section -->
    <footer :style="{ background: templateValue.colors.tertiary }" class="py-8">
      <div
        class="container mx-auto px-6 text-center"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <p class="mb-4">
          {{ textContent.footerText }}
        </p>
        <div class="flex justify-center space-x-4">
          <div>
            {{ textContent.privacyPolicy }}
          </div>
          <div>
            {{ textContent.termsOfService }}
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// import DropImage from '@/components/custom/DropImage.vue'
import { defineProps, reactive, ref } from 'vue'
import type { TextContent3 } from '@/types/TextContents'
import type { TemplateValues } from '@/types/TemplateValues'
import { getCustomStyle } from '@/lib/utils'
import { getTextContent } from '@/service'
import Image from '@/components/ui/Image.vue'

const loading = ref(false)

const textContent = reactive<TextContent3>({
  logo: '',
  navLinks: [],
  navButton: '',
  heroTitle: '',
  heroDescription: '',
  heroButton: '',
  advantage: {
    title: '',
    description: '',
    image: '',
  },
  features: {
    title: '',
    features: [],
  },
  footerText: '',
  privacyPolicy: '',
  termsOfService: '',
})

defineProps<{
  templateValue: TemplateValues
}>()

const retriveTextContent = async () => {
  loading.value = true
  try {
    const response = await getTextContent('textContent3')
    if (response) Object.assign(textContent, response)
    else console.log('No content found')
  } catch (error) {
    console.log('Error retrieving text content', error)
  } finally {
    loading.value = false
  }
}

retriveTextContent()
// Method to handle background color for both solid colors and gradients
const getBackgroundColor = (primary: string, secondary: string = ''): string => {
  // If primary is a gradient (it contains 'gradient' keyword), use it directly
  if (primary.includes('gradient')) {
    return primary
  }
  // Otherwise, create a linear gradient with primary and secondary color
  return `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`
}
</script>
