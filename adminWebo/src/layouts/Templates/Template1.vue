<template>
  <div :style="{ background: selectedColor.background }" class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative">
      <div class="container mx-auto flex flex-col md:flex-row items-center px-6 py-20">
        <!-- Left Content -->
        <div class="md:w-1/2 text-center md:text-left">
          <h1
            contenteditable="true"
            :style="getCustomStyle(selectedColor.primary)"
            class="text-5xl font-bold leading-tight"
            @input="updateText('heroTitle', $event, textContent)"
          >
            {{ textContent.heroTitle }}
          </h1>
          <p
            contenteditable="true"
            :style="getCustomStyle(selectedColor.font)"
            class="text-lg mt-4"
            @input="updateText('heroDescription', $event, textContent)"
          >
            {{ textContent.heroDescription }}
          </p>
          <div class="mt-6 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div
              :style="{ background: selectedColor.primary, color: selectedColor.font }"
              class="px-8 py-3 rounded-full font-semibold hover:opacity-90"
            >
              <span
                contenteditable="true"
                :style="getCustomStyle(selectedColor.font)"
                @input="updateText('heroButton1', $event, textContent)"
                >{{ textContent.heroButton1 }}</span
              >
            </div>
            <div
              :style="getBorderStyle(selectedColor.secondary)"
              class="px-8 py-3 border rounded-full hover:opacity-90"
              @input="updateText('heroButton2', $event, textContent)"
            >
              <span contenteditable="true" :style="getCustomStyle(selectedColor.font)">{{
                textContent.heroButton2
              }}</span>
            </div>
          </div>
        </div>

        <!-- Right Image -->
        <div class="md:w-1/2 mt-8 md:mt-0 md:ml-4">
          <DropImage v-model:image-src="textContent.heroImage" class="aspect-video" />
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20" :style="{ background: selectedColor.tertiary }" id="features">
      <div class="container mx-auto px-6 text-center">
        <h2
          contenteditable="true"
          class="text-3xl font-bold"
          :style="getCustomStyle(selectedColor.primary)"
          @input="updateText('featuresTitle', $event, textContent)"
        >
          {{ textContent.featuresTitle }}
        </h2>
        <p
          contenteditable="true"
          :style="getCustomStyle(selectedColor.font)"
          class="text-lg mt-4"
          @input="updateText('featuresDescription', $event, textContent)"
        >
          {{ textContent.featuresDescription }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div
            v-for="(feature, index) in textContent.features"
            :key="index"
            :style="{ background: selectedColor.secondary }"
            class="p-6 rounded-lg shadow-lg"
          >
            <h3
              contenteditable="true"
              :style="getCustomStyle(selectedColor.font)"
              class="text-xl font-semibold"
              @input="updateText(`features[${index}].title`, $event, textContent)"
            >
              {{ feature.title }}
            </h3>
            <p
              contenteditable="true"
              :style="getCustomStyle(selectedColor.font)"
              class="mt-2"
              @input="updateText(`features[${index}].description`, $event, textContent)"
            >
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Section -->
    <section class="py-20">
      <div class="container mx-auto px-6 text-center">
        <h2
          contenteditable="true"
          class="text-3xl font-bold"
          :style="getCustomStyle(selectedColor.tertiary)"
          @input="updateText('actionFeatures.actionTitle', $event, textContent)"
        >
          {{ textContent.actionFeatures.actionTitle }}
        </h2>
        <p
          contenteditable="true"
          :style="getCustomStyle(selectedColor.font)"
          class="text-lg mt-4"
          @input="updateText('actionFeatures.actionDescription', $event, textContent)"
        >
          {{ textContent.actionFeatures.actionDescription }}
        </p>
        <div class="mt-10 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8">
          <div
            v-for="(feature, index) in textContent.actionFeatures.features"
            :key="index"
            class="md:basis-1/3"
          >
            <DropImage v-model:image-src="feature.image" class="aspect-square p-10" />
            <h3
              contenteditable="true"
              class="text-xl font-semibold mt-4"
              :style="getCustomStyle(selectedColor.primary)"
              @input="updateText(`actionFeatures.features[${index}].title`, $event, textContent)"
            >
              {{ feature.title }}
            </h3>
            <p
              contenteditable="true"
              :style="getCustomStyle(selectedColor.font)"
              @input="
                updateText(`actionFeatures.features[${index}].description`, $event, textContent)
              "
            >
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer
      :style="{ background: selectedColor.secondary, color: selectedColor.font }"
      class="py-8"
    >
      <div class="container mx-auto px-6 text-center" :style="getCustomStyle(selectedColor.font)">
        <p contenteditable="true" @input="updateText('footerText', $event, textContent)">
          {{ textContent.footerText }}
        </p>
        <div class="flex justify-center space-x-6 mt-4">
          <p contenteditable="true" @input="updateText('privacyPolicy', $event, textContent)">
            {{ textContent.privacyPolicy }}
          </p>
          <p contenteditable="true" @input="updateText('termsOfService', $event, textContent)">
            {{ textContent.termsOfService }}
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { defineProps, reactive, watch } from 'vue'
import { getCustomStyle, isSubmitted, updateText } from '@/lib/utils'
import DropImage from '@/components/custom/DropImage.vue'
import { storeTextContent } from '@/service'
import type { TextContent1 } from '@/types/TextContents'

defineProps({
  selectedColor: {
    type: Object as () => {
      primary: string
      secondary: string
      tertiary: string
      font: string
      background: string
    },
    required: true,
  },
})

watch(isSubmitted, () => {
  if (isSubmitted.submitted === true)
    storeTextContent(textContent as TextContent1 & { type: 'textContent1' }, 'textContent1')
})

const textContent: TextContent1 = reactive({
  heroTitle: 'Your Next Big Innovation',
  heroDescription:
    'Discover the ultimate solution to streamline your workflow and empower your business.',
  heroButton1: 'Explore Features',
  heroButton2: 'Contact Us',
  heroImage: '',
  featuresTitle: 'Powerful Features',
  featuresDescription: 'Unlock the potential of your business with cutting-edge technology.',
  features: [
    {
      title: 'Customizable',
      description: 'Easily adapt the product to fit your needs.',
    },
    {
      title: 'Data-Driven Insights',
      description: 'Make smarter decisions with analytics.',
    },
    {
      title: 'Secure',
      description: 'State-of-the-art security to protect your data.',
    },
  ],
  actionFeatures: {
    actionTitle: 'See it in Action',
    actionDescription: 'Explore the key benefits and how they work.',
    features: [
      {
        image: '',
        title: 'Feature 1',
        description: 'A brief description of how this feature works.',
      },
      {
        image: '',
        title: 'Feature 2',
        description: 'Highlight the benefits of this feature.',
      },
      {
        image: '',
        title: 'Feature 3',
        description: 'Explain the advantages of using this feature.',
      },
    ],
  },
  footerText: '&copy; 2025 Productify. All Rights Reserved.',
  privacyPolicy: 'Privacy Policy',
  termsOfService: 'Terms of Service',
})

const getBorderStyle = (color: string) => {
  if (color.includes('linear-gradient')) {
    return { borderImage: `${color} 1` }
  }
  return { borderColor: color }
}
</script>
