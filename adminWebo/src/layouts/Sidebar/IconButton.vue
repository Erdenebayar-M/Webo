<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="ghost" size="icon" class="rounded-lg" :aria-label="label">
          <!-- Selected page -->
          <!-- <Button variant="ghost" size="icon" class="rounded-lg bg-muted" :aria-label="label">  -->
          <slot name="icon" />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right" :side-offset="5">{{ label }}</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>

<script setup lang="ts">
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import Button from '@/components/ui/button/Button.vue'

defineProps({
  label: {
    type: String,
    required: true,
  },
})
</script>
