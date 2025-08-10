<template>
  <Select>
    <SelectTrigger :id="id" class="items-start [&_[data-description]]:hidden">
      <SelectValue :placeholder="placeholder" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem v-for="option in options" :key="option.value" :value="option.value">
        <div class="flex items-start gap-3 text-muted-foreground">
          <component :is="option.icon" class="size-5" />
          <div class="grid gap-0.5">
            <p>
              Neural
              <span class="font-medium text-foreground"> {{ option.label }} </span>
            </p>
            <p class="text-xs" data-description>{{ option.description }}</p>
          </div>
        </div>
      </SelectItem>
    </SelectContent>
  </Select>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
interface SelectOption {
  value: string
  label: string
  description: string
  icon: any
}

defineProps<{
  id: string
  placeholder?: string
  options: SelectOption[]
}>()
</script>
