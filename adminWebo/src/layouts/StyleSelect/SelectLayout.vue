<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import { Card, CardContent } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import StyleSelectCard from './StyleSelectCard.vue'

const props = defineProps({
  selectedTemplate: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:selectedTemplate'])

const templates = ['template1', 'template2', 'template3']

const handleCardClick = (template: string) => {
  emit('update:selectedTemplate', template)
}
</script>

<template>
  <StyleSelectCard title="Layouts">
    <Carousel class="relative w-full max-w-sm" :opts="{ align: 'start' }">
      <CarouselContent class="-ml-1">
        <CarouselItem
          v-for="(template, index) in templates"
          :key="template"
          class="pl-1 md:basis-1/2 lg:basis-1/3"
        >
          <div class="p-1">
            <Card
              :class="{
                'ring-2 ring-blue-500': props.selectedTemplate === template,
              }"
              class="cursor-pointer hover:scale-105 duration-150"
              @click="handleCardClick(template)"
            >
              <CardContent class="flex aspect-square items-center justify-center p-6">
                <span class="text-2xl font-semibold">{{ index + 1 }}</span>
              </CardContent>
            </Card>
          </div>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  </StyleSelectCard>
</template>
