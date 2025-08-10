<template>
  <div :style="{ background: templateValue.colors.background }" class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative">
      <div class="container mx-auto flex flex-col md:flex-row items-center px-6 py-20">
        <!-- Left Content -->
        <div class="md:w-1/2 text-center md:text-left">
          <h1
            :style="getCustomStyle(templateValue.colors.primary)"
            class="text-5xl font-bold leading-tight"
          >
            {{ textContent.heroTitle }}
          </h1>
          <p :style="getCustomStyle(templateValue.colors.font)" class="text-lg mt-4">
            {{ textContent.heroDescription }}
          </p>
          <div class="mt-6 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div
              :style="{
                background: templateValue.colors.primary,
                color: templateValue.colors.font,
              }"
              class="px-8 py-3 rounded-full font-semibold hover:opacity-90"
            >
              <span :style="getCustomStyle(templateValue.colors.font)">{{
                textContent.heroButton1
              }}</span>
            </div>
            <div
              :style="getBorderStyle(templateValue.colors.secondary)"
              class="px-8 py-3 border rounded-full hover:opacity-90"
            >
              <span :style="getCustomStyle(templateValue.colors.font)">{{
                textContent.heroButton2
              }}</span>
            </div>
          </div>
        </div>

        <!-- Right Image -->
        <div class="md:w-1/2 mt-8 md:mt-0 md:ml-4">
          <!-- <DropImage v-model:image-src="textContent.heroImage" /> -->
          <Image :alt="textContent.heroTitle" :src="textContent.heroImage" class="aspect-video" />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20" :style="{ background: templateValue.colors.tertiary }" id="features">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold" :style="getCustomStyle(templateValue.colors.primary)">
          {{ textContent.featuresTitle }}
        </h2>
        <p :style="getCustomStyle(templateValue.colors.font)" class="text-lg mt-4">
          {{ textContent.featuresDescription }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div
            v-for="(feature, index) in textContent.features"
            :key="index"
            :style="{ background: templateValue.colors.secondary }"
            class="p-6 rounded-lg shadow-lg"
          >
            <h3 :style="getCustomStyle(templateValue.colors.font)" class="text-xl font-semibold">
              {{ feature.title }}
            </h3>
            <p :style="getCustomStyle(templateValue.colors.font)" class="mt-2">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold" :style="getCustomStyle(templateValue.colors.tertiary)">
          {{ textContent.actionFeatures.actionTitle }}
        </h2>
        <p :style="getCustomStyle(templateValue.colors.font)" class="text-lg mt-4">
          {{ textContent.actionFeatures.actionDescription }}
        </p>
        <div class="mt-10 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8">
          <div
            v-for="(feature, index) in textContent.actionFeatures.features"
            :key="index"
            class="md:basis-1/3 p-10"
          >
            <!-- <DropImage v-model:image-src="feature.image" class="aspect-square" /> -->
            <Image :alt="feature.title" :src="feature.image" class="aspect-square" />
            <h3
              class="text-xl font-semibold mt-4"
              :style="getCustomStyle(templateValue.colors.primary)"
            >
              {{ feature.title }}
            </h3>
            <p :style="getCustomStyle(templateValue.colors.font)">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer
      :style="{ background: templateValue.colors.secondary, color: templateValue.colors.font }"
      class="py-8"
    >
      <div
        class="container mx-auto px-6 text-center"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <p>
          {{ textContent.footerText }}
        </p>
        <div class="flex justify-center space-x-6 mt-4">
          <p>
            {{ textContent.privacyPolicy }}
          </p>
          <p>
            {{ textContent.termsOfService }}
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { defineProps, reactive, ref } from 'vue'
import { getCustomStyle } from '@/lib/utils'
import type { TextContent1 } from '@/types/TextContents'
import type { TemplateValues } from '@/types/TemplateValues'
import { getTextContent } from '@/service'
import Image from '@/components/ui/Image.vue'

defineProps<{
  templateValue: TemplateValues
}>()

const loading = ref(false)

const textContent: TextContent1 = reactive({
  heroTitle: '',
  heroDescription: '',
  heroButton1: '',
  heroButton2: '',
  heroImage: '',
  featuresTitle: '',
  featuresDescription: '',
  features: [],
  actionFeatures: {
    actionTitle: '',
    actionDescription: '',
    features: [],
  },
  footerText: '',
  privacyPolicy: '',
  termsOfService: '',
})

const retriveTextContent = async () => {
  loading.value = true
  try {
    const response = await getTextContent('textContent1')
    if (response) Object.assign(textContent, response)
    else console.log('No content found')
  } catch (error) {
    console.log('Error retrieving text content', error)
  } finally {
    loading.value = false
  }
}

retriveTextContent()

const getBorderStyle = (color: string) => {
  if (color.includes('linear-gradient')) {
    return { borderImage: `${color} 1` }
  }
  return { borderColor: color }
}
</script>
