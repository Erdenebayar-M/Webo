<template>
  <fieldset class="grid gap-6 rounded-lg border p-4">
    <legend class="-ml-1 px-1 text-sm font-medium">{{ title }}</legend>
    <slot />
  </fieldset>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
})
</script>
