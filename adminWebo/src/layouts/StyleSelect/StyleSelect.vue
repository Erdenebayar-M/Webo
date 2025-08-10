<script setup lang="ts">
import SelectLayout from './SelectLayout.vue'
import SelectColors from './SelectColors.vue'
import { defineProps, defineEmits } from 'vue'
import Button from '@/components/ui/button/Button.vue'
import { isSubmitted } from '@/lib/utils'
import ImageUpload from './ImageUpload.vue'

defineProps({
  selectedTemplate: {
    type: String,
    required: true,
  },
  selectedColor: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:selectedTemplate', 'update:selectedColor'])
</script>

<template>
  <form class="grid w-full items-start gap-6">
    <SelectLayout
      selectedTemplate="selectedTemplate"
      @update:selectedTemplate="emit('update:selectedTemplate', $event)"
    />
    <SelectColors
      :selectedColor="selectedColor"
      @update:selectedColor="emit('update:selectedColor', $event)"
    />
    <ImageUpload />
    <Button variant="default" @click.prevent="isSubmitted.submit()"> Save</Button>
  </form>
</template>

<style scoped></style>
