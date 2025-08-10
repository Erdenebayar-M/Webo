<script setup lang="ts">
import StyleSelectCard from './StyleSelectCard.vue'
import SelectColorCombination from './SelectColorCombination.vue'
import CollapsibleColorSelect from './CollapsibleColorSelect.vue'
import ColorPickerGroup from './ColorPickerGroup.vue'
import Separator from '@/components/ui/separator/Separator.vue'

defineProps({
  selectedColor: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['update:selectedColor'])

const colorOptions = [
  { label: 'Font', type: 'font' },
  { label: 'Background', type: 'background' },
]
</script>

<template>
  <StyleSelectCard title="Color">
    <div class="flex-col gap-y-6">
      <div class="mb-2">
        <SelectColorCombination @update:selected-color="emit('update:selectedColor', $event)" />
      </div>
      <div class="flex flex-col gap-y-2">
        <ColorPickerGroup
          :selected-color="selectedColor"
          @update:selected-color="emit('update:selectedColor', $event)"
          :color-options="colorOptions"
        />
      </div>
      <Separator class="my-4" />
      <CollapsibleColorSelect
        :selected-color="selectedColor"
        @update:selectedColor="emit('update:selectedColor', $event)"
      />
    </div>
  </StyleSelectCard>
</template>
