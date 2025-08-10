<template>
  <Collapsible v-model:open="isOpen" class="w-full space-y-2">
    <div class="flex items-center justify-between space-x-4">
      <h4 class="text-sm font-semibold">Custom colors</h4>
      <CollapsibleTrigger as-child>
        <Button variant="ghost" size="sm" class="w-9 p-0">
          <ChevronsUpDown class="h-4 w-4" />
          <span class="sr-only">Toggle</span>
        </Button>
      </CollapsibleTrigger>
    </div>

    <CollapsibleContent class="space-y-2">
      <ColorPickerGroup
        :selected-color="selectedColor"
        :color-options="colorOptions"
        @update:selectedColor="emit('update:selectedColor', $event)"
      />
    </CollapsibleContent>
  </Collapsible>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue'
import ColorPickerGroup from './ColorPickerGroup.vue'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Button } from '@/components/ui/button'
import { ChevronsUpDown } from 'lucide-vue-next'

defineProps({
  selectedColor: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['update:selectedColor'])

const isOpen = ref(false)

const colorOptions = [
  { label: 'Primary', type: 'primary' },
  { label: 'Secondary', type: 'secondary' },
  { label: 'Tertiary', type: 'tertiary' },
]
</script>
