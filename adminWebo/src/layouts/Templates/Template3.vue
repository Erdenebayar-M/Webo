<template>
  <div :style="{ background: selectedColor.background }" class="min-h-screen">
    <!-- Header Section -->
    <header :style="{ background: selectedColor.primary }" class="shadow-lg sticky top-0 z-50">
      <nav
        class="container mx-auto flex justify-between items-center py-4 px-6"
        :style="getCustomStyle(selectedColor.font)"
      >
        <!-- Logo -->
        <div class="text-2xl font-extrabold tracking-wide">
          <div
            contenteditable="true"
            @input="updateText('logo', $event, textContent)"
            class="hover:opacity-90"
          >
            {{ textContent.logo }}
          </div>
        </div>

        <!-- Navigation -->
        <ul class="hidden lg:flex space-x-8">
          <li v-for="(link, index) in textContent.navLinks" :key="index">
            <div
              contenteditable="true"
              @input="updateText(`navLinks[${index}].item`, $event, textContent)"
            >
              {{ link.item }}
            </div>
          </li>
        </ul>

        <!-- CTA -->
        <div
          :style="{ background: selectedColor.secondary, color: selectedColor.font }"
          class="px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90"
        >
          <span
            contenteditable="true"
            @input="updateText('navButton', $event, textContent)"
            :style="getCustomStyle(selectedColor.font)"
            >{{ textContent.navButton }}</span
          >
        </div>
      </nav>
    </header>

    <!-- Hero Section -->
    <section
      :style="{
        background: getBackgroundColor(selectedColor.primary, selectedColor.secondary),
        color: selectedColor.font,
      }"
      class="py-20"
      id="hero"
    >
      <div
        class="container flex flex-col items-center mx-auto px-6 text-center"
        :style="getCustomStyle(selectedColor.font)"
      >
        <h1
          contenteditable="true"
          @input="updateText('heroTitle', $event, textContent)"
          class="text-5xl font-extrabold leading-tight mb-6"
        >
          {{ textContent.heroTitle }}
        </h1>
        <p
          contenteditable="true"
          @input="updateText('heroDescription', $event, textContent)"
          class="text-lg mb-8"
        >
          {{ textContent.heroDescription }}
        </p>
        <div
          :style="{ background: selectedColor.secondary, color: selectedColor.font }"
          class="w-fit px-8 py-3 rounded-full text-lg shadow-md hover:opacity-90"
        >
          <span
            contenteditable="true"
            @input="updateText('heroButton', $event, textContent)"
            :style="getCustomStyle(selectedColor.font)"
            >{{ textContent.heroButton }}</span
          >
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-16" :style="{ background: selectedColor.background }" id="about">
      <div class="container mx-auto px-6 text-center" :style="getCustomStyle(selectedColor.font)">
        <h2
          contenteditable="true"
          @input="updateText('advantage.title', $event, textContent)"
          class="text-3xl font-bold mb-6"
        >
          {{ textContent.advantage.title }}
        </h2>
        <p
          contenteditable="true"
          @input="updateText('advantage.description', $event, textContent)"
          class="text-lg mb-8"
        >
          {{ textContent.advantage.description }}
        </p>
        <div class="flex items-center items-center">
          <DropImage v-model:image-src="textContent.advantage.image" class="aspect-video" />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16" id="features">
      <div class="container mx-auto px-6" :style="getCustomStyle(selectedColor.font)">
        <h2
          contenteditable="true"
          @input="updateText('features.title', $event, textContent)"
          class="text-3xl font-bold text-center mb-8"
        >
          {{ textContent.features.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Feature Cards -->
          <div
            v-for="(feature, index) in textContent.features.features"
            :key="index"
            class="p-8 rounded shadow-md text-center"
            :style="{ background: selectedColor.secondary }"
          >
            <i class="fas fa-bolt text-4xl mb-4" :style="{ color: selectedColor.primary }"></i>
            <h3
              contenteditable="true"
              @input="updateText(`features.features[${index}].title`, $event, textContent)"
              class="text-xl font-semibold"
            >
              {{ feature.title }}
            </h3>
            <p
              contenteditable="true"
              @input="updateText(`features.features[${index}].description`, $event, textContent)"
              class="mt-2"
            >
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer Section -->
    <footer :style="{ background: selectedColor.tertiary }" class="py-8">
      <div class="container mx-auto px-6 text-center" :style="getCustomStyle(selectedColor.font)">
        <p
          contenteditable="true"
          @input="updateText('footerText', $event, textContent)"
          class="mb-4"
        >
          {{ textContent.footerText }}
        </p>
        <div class="flex justify-center space-x-4">
          <div contenteditable="true" @input="updateText('privacyPolicy', $event, textContent)">
            {{ textContent.privacyPolicy }}
          </div>
          <div contenteditable="true" @input="updateText('termsOfService', $event, textContent)">
            {{ textContent.termsOfService }}
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import DropImage from '@/components/custom/DropImage.vue'
import { getCustomStyle, isSubmitted, updateText } from '@/lib/utils'
import { defineProps, reactive, watch } from 'vue'
import { storeTextContent } from '@/service'
import type { TextContent3 } from '@/types/TextContents'

defineProps({
  selectedColor: {
    type: Object,
    required: true,
  },
})

watch(isSubmitted, () => {
  if (isSubmitted.submitted === true)
    storeTextContent(textContent as TextContent3 & { type: 'textContent3' }, 'textContent3')
})

const getBackgroundColor = (primary: string, secondary: string = ''): string => {
  if (primary.includes('gradient')) {
    return primary
  }
  return `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`
}

const textContent: TextContent3 = reactive({
  logo: 'BrandLogo',
  navLinks: [
    { item: 'About ' },
    { item: 'Features ' },
    { item: 'Testimonials' },
    { item: 'Contact' },
  ],
  navButton: 'Get Started',
  heroTitle: 'Elevate Your Business with BrandLogo',
  heroDescription: 'A cutting-edge platform that streamlines your workflow and boosts efficiency.',
  heroButton: 'Learn More',
  advantage: {
    title: 'Why Choose Us?',
    description:
      'We combine advanced technology with user-friendly design to help businesses succeed.',
    image: '',
  },
  features: {
    title: 'Features That Set Us Apart',
    features: [
      {
        title: 'Speed',
        description: 'Lightning-fast performance for every task.',
      },
      {
        title: 'Security',
        description: 'Your data is always safe with us.',
      },
      {
        title: 'AI-Powered',
        description: 'Harness the power of AI to get ahead.',
      },
    ],
  },

  footerText: '&copy; 2025 Your Company. All Rights Reserved.',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
})
</script>
