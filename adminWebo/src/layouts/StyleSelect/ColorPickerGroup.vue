<template>
  <div
    v-for="(color, key) in colorOptions"
    :key="key"
    class="flex items-center justify-between rounded-lg"
  >
    <Label for="key">{{ color.label }}</Label>
    <ColorPicker
      :id="key"
      :selected-color="selectedColor[color.type]"
      :selected-key="color.type"
      @update:selected-color="handleColorChange(color.type, $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import ColorPicker from '@/components/custom/ColorPicker.vue'
import Label from '@/components/ui/label/Label.vue'

defineProps({
  selectedColor: {
    type: Object,
    default: () => ({}),
  },
  colorOptions: {
    type: Array as () => Array<{ label: string; type: string }>,
    default: () => [],
  },
})

const emit = defineEmits(['update:selectedColor'])

const handleColorChange = (colorKey: string, colorValue: string) => {
  emit('update:selectedColor', { [colorKey]: colorValue })
}
</script>
