<template>
  <div :style="{ background: selectedColor.background }" class="min-h-screen">
    <!-- Header Section -->
    <header
      :style="{
        background: selectedColor.primary,
      }"
      class="shadow-lg"
    >
      <nav
        class="container mx-auto flex justify-between items-center py-4 px-6"
        :style="getCustomStyle(selectedColor.font)"
      >
        <!-- Logo -->
        <div class="text-2xl font-bold">
          <div
            contenteditable="true"
            @input="updateText('logo', $event, textContent)"
            class="hover:opacity-80"
          >
            {{ textContent.logo }}
          </div>
        </div>

        <!-- Navigation Links -->
        <ul class="hidden md:flex space-x-6">
          <li v-for="(link, index) in textContent.navLinks" :key="index">
            <div
              contenteditable="true"
              @input="updateText(`navLinks[${index}].item`, $event, textContent)"
              class="hover:opacity-80"
            >
              {{ link.item }}
            </div>
          </li>
        </ul>

        <!-- CTA Button -->
        <div
          :style="{ background: selectedColor.secondary, color: selectedColor.font }"
          class="px-4 py-2 rounded-full text-sm hover:opacity-90"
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
    <section class="py-20 text-center" id="hero">
      <div
        class="container mx-auto px-6 flex flex-col items-center"
        :style="getCustomStyle(selectedColor.font)"
      >
        <h1
          contenteditable="true"
          @input="updateText('heroTitle', $event, textContent)"
          class="text-5xl font-bold mb-4"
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
          :style="{ background: selectedColor.primary }"
          class="w-fit px-6 py-3 rounded-full text-lg shadow-md hover:opacity-90"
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

    <!-- Features Section -->
    <section class="py-16" id="features">
      <div class="container mx-auto px-6 text-center">
        <h2
          contenteditable="true"
          @input="updateText('features.title', $event, textContent)"
          class="text-3xl font-semibold mb-8"
          :style="getCustomStyle(selectedColor.font)"
        >
          {{ textContent.features.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in textContent.features.features"
            :key="index"
            class="p-6 bg-white rounded shadow-lg"
            :style="{ ...getCustomStyle(selectedColor.font), background: selectedColor.secondary }"
          >
            <h3
              contenteditable="true"
              @input="updateText(`features.features[${index}].title`, $event, textContent)"
              class="text-xl font-bold mb-2"
            >
              {{ feature.title }}
            </h3>
            <p
              contenteditable="true"
              @input="updateText(`features.features[${index}].description`, $event, textContent)"
              class="text-sm text-gray-600"
            >
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="py-16" id="pricing">
      <div class="container mx-auto px-6 text-center">
        <h2
          contenteditable="true"
          @input="updateText('plans.title', $event, textContent)"
          class="text-3xl font-semibold mb-8"
          :style="getCustomStyle(selectedColor.font)"
        >
          {{ textContent.plans.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(plan, index) in textContent.plans.plan"
            :key="index"
            class="p-6 bg-white rounded shadow-lg"
            :style="{ ...getCustomStyle(selectedColor.font), background: selectedColor.secondary }"
          >
            <h3
              contenteditable="true"
              @input="updateText(`plans.plan[${index}].title`, $event, textContent)"
              class="text-xl font-bold mb-4"
            >
              {{ plan.title }}
            </h3>
            <p
              contenteditable="true"
              @input="updateText(`plans.plan[${index}].price`, $event, textContent)"
              class="text-4xl font-bold"
            >
              {{ plan.price }}
            </p>
            <p
              contenteditable="true"
              @input="updateText(`plans.plan[${index}].description`, $event, textContent)"
              class="mt-2 text-sm"
            >
              {{ plan.description }}
            </p>
            <div
              :style="{ background: selectedColor.primary }"
              class="mt-4 px-6 py-2 rounded shadow-md hover:opacity-90"
            >
              <span
                contenteditable="true"
                @input="updateText(`plans.plan[${index}].buttonTxt`, $event, textContent)"
                :style="getCustomStyle(selectedColor.font)"
                >{{ plan.buttonTxt }}</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer Section -->
    <footer
      :style="{
        background: selectedColor.tertiary,
      }"
      class="py-8"
    >
      <div class="container mx-auto px-6 text-center" :style="getCustomStyle(selectedColor.font)">
        <p contenteditable="true" @input="updateText('footerText', $event, textContent)">
          {{ textContent.footerText }}
        </p>
        <p class="mt-4">
          <a
            href="#"
            contenteditable="true"
            @input="updateText('privacyPolicy', $event, textContent)"
            class="hover:underline"
            >{{ textContent.privacyPolicy }}</a
          >
          |
          <a
            href="#"
            contenteditable="true"
            @input="updateText('termsOfService', $event, textContent)"
            class="hover:underline"
            >{{ textContent.termsOfService }}</a
          >
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive, defineProps, watch } from 'vue'
import { getCustomStyle, isSubmitted, updateText } from '@/lib/utils'
import { storeTextContent } from '@/service'
import type { TextContent2 } from '@/types/TextContents'

watch(isSubmitted, () => {
  if (isSubmitted.submitted === true)
    storeTextContent(textContent as TextContent2 & { type: 'textContent2' }, 'textContent2')
})
interface SelectedColor {
  primary: string
  secondary: string
  tertiary: string
  background: string
  font: string
}

defineProps<{
  selectedColor: SelectedColor
}>()

const textContent: TextContent2 = reactive({
  logo: 'YourProduct',
  navLinks: [{ item: 'Features ' }, { item: 'Pricing' }, { item: 'Contact' }],
  navButton: 'Get Started',
  heroTitle: 'Revolutionize Your Workflow',
  heroDescription: 'Discover how YourProduct can simplify your tasks and increase productivity.',
  heroButton: 'Learn More',
  features: {
    title: 'Product Features',
    features: [
      {
        title: 'Easy to Use',
        description: 'Our platform is intuitive and user-friendly, so you can get started quickly.',
      },
      {
        title: 'Powerful Tools',
        description: 'Access a wide range of tools designed to maximize your productivity.',
      },
      {
        title: 'Secure Platform',
        description: 'Your data is safe with our industry-leading security protocols.',
      },
    ],
  },
  plans: {
    title: 'Pricing Plans',
    plan: [
      {
        title: 'Basic',
        price: '$9.99',
        description: 'Perfect for individuals',
        buttonTxt: 'Choose Plan',
      },
      {
        title: 'Pro',
        price: '$29.99',
        description: 'Ideal for small teams',
        buttonTxt: 'Choose Plan',
      },
      {
        title: 'Enterprise',
        price: 'Contact Us',
        description: 'Tailored for large businesses',
        buttonTxt: 'Contact Us',
      },
    ],
  },
  footerText: '&copy; 2025 Your Company. All Rights Reserved.',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
})
</script>
