<template>
  <div :style="{ background: templateValue.colors.background }" class="min-h-screen">
    <!-- Header Section -->
    <header
      :style="{
        background: templateValue.colors.primary,
      }"
      class="shadow-lg"
    >
      <nav
        class="container mx-auto flex justify-between items-center py-4 px-6"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <!-- Logo -->
        <div class="text-2xl font-bold">
          <div class="hover:opacity-80">
            {{ textContent.logo }}
          </div>
        </div>

        <!-- Navigation Links -->
        <ul class="hidden md:flex space-x-6">
          <li v-for="(link, index) in textContent.navLinks" :key="index">
            <div class="hover:opacity-80">
              {{ link.item }}
            </div>
          </li>
        </ul>

        <!-- CTA Button -->
        <div
          :style="{ background: templateValue.colors.secondary, color: templateValue.colors.font }"
          class="px-4 py-2 rounded-full text-sm hover:opacity-90"
        >
          <span :style="getCustomStyle(templateValue.colors.font)">{{
            textContent.navButton
          }}</span>
        </div>
      </nav>
    </header>

    <!-- Hero Section -->
    <section class="py-20 text-center" id="hero">
      <div
        class="container mx-auto px-6 flex flex-col items-center"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <h1 class="text-5xl font-bold mb-4">
          {{ textContent.heroTitle }}
        </h1>
        <p class="text-lg mb-8">
          {{ textContent.heroDescription }}
        </p>
        <div
          :style="{ background: templateValue.colors.primary }"
          class="w-fit px-6 py-3 rounded-full text-lg shadow-md hover:opacity-90"
        >
          <span :style="getCustomStyle(templateValue.colors.font)">{{
            textContent.heroButton
          }}</span>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16" id="features">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-semibold mb-8" :style="getCustomStyle(templateValue.colors.font)">
          {{ textContent.features.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in textContent.features.features"
            :key="index"
            class="p-6 bg-white rounded shadow-lg"
            :style="{
              ...getCustomStyle(templateValue.colors.font),
              background: templateValue.colors.secondary,
            }"
          >
            <h3 class="text-xl font-bold mb-2">
              {{ feature.title }}
            </h3>
            <p class="text-sm text-gray-600">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="py-16" id="pricing">
      <div class="container mx-auto px-6 text-center">
        <h2 class="text-3xl font-semibold mb-8" :style="getCustomStyle(templateValue.colors.font)">
          {{ textContent.plans.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(plan, index) in textContent.plans.plan"
            :key="index"
            class="p-6 bg-white rounded shadow-lg"
            :style="{
              ...getCustomStyle(templateValue.colors.font),
              background: templateValue.colors.secondary,
            }"
          >
            <h3 class="text-xl font-bold mb-4">
              {{ plan.title }}
            </h3>
            <p class="text-4xl font-bold">
              {{ plan.price }}
            </p>
            <p class="mt-2 text-sm">
              {{ plan.description }}
            </p>
            <div
              :style="{ background: templateValue.colors.primary }"
              class="mt-4 px-6 py-2 rounded shadow-md hover:opacity-90"
            >
              <span :style="getCustomStyle(templateValue.colors.font)">{{ plan.buttonTxt }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer Section -->
    <footer
      :style="{
        background: templateValue.colors.tertiary,
      }"
      class="py-8"
    >
      <div
        class="container mx-auto px-6 text-center"
        :style="getCustomStyle(templateValue.colors.font)"
      >
        <p>{{ textContent.footerText }}</p>

        <p class="mt-4">
          <a href="#" class="hover:underline">{{ textContent.privacyPolicy }}</a>
          |
          <a href="#" class="hover:underline">{{ textContent.termsOfService }}</a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive, defineProps, ref } from 'vue'
import { getCustomStyle } from '@/lib/utils'
import type { TextContent2 } from '@/types/TextContents'
import type { TemplateValues } from '@/types/TemplateValues'
import { getTextContent } from '@/service'

const loading = ref(false)

defineProps<{
  templateValue: TemplateValues
}>()

const textContent: TextContent2 = reactive({
  logo: '',
  navLinks: [],
  navButton: '',
  heroTitle: '',
  heroDescription: '',
  heroButton: '',
  features: {
    title: '',
    features: [],
  },
  plans: {
    title: '',
    plan: [],
  },
  footerText: '',
  privacyPolicy: '',
  termsOfService: '',
})

const retriveTextContent = async () => {
  loading.value = true
  try {
    const response = await getTextContent('textContent2')
    if (response) {
      console.log('response template 2:', response)
      Object.assign(textContent, response)
    } else console.log('No content found')
  } catch (error) {
    console.log('Error retrieving text content', error)
  } finally {
    loading.value = false
  }
}

retriveTextContent()
</script>
