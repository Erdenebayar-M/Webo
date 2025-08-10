<script setup lang="ts">
import StyleSelectCard from './StyleSelectCard.vue'
import SelectWithImageDesc from '@/components/ui/select-with-image-desc/SelectWithImageDesc.vue'
import { Rabbit, Bird, Turtle } from 'lucide-vue-next'
import Label from '@/components/ui/label/Label.vue'
import Input from '@/components/ui/input/Input.vue'

const modelOptions = [
  {
    value: 'genesis',
    label: 'Genesiseeeeee',
    description: 'Our fastest model for general use cases.',
    icon: Rabbit,
  },
  {
    value: 'explorer',
    label: 'Explorer',
    description: 'Performance and speed for efficiency.',
    icon: Bird,
  },
  {
    value: 'quantum',
    label: 'Quantum',
    description: 'The most powerful model for complex computations.',
    icon: Turtle,
  },
]
</script>
<template>
  <StyleSelectCard title="Settings">
    <div class="grid gap-3">
      <Label for="model">Model</Label>
      <SelectWithImageDesc id="model" placeholder="Select a model" :options="modelOptions" />
    </div>
    <div class="grid gap-3">
      <Label for="temperature">Temperature</Label>
      <Input id="temperature" type="number" placeholder="0.4" />
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div class="grid gap-3">
        <Label for="top-p">Top P</Label>
        <Input id="top-p" type="number" placeholder="0.7" />
      </div>
      <div class="grid gap-3">
        <Label for="top-k">Top K</Label>
        <Input id="top-k" type="number" placeholder="0.0" />
      </div>
    </div>
  </StyleSelectCard>
</template>
