<template>
  <img :alt="alt" :src="src" class="h-full w-full object-cover rounded-md" />
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

defineProps<{
  alt: string
  src: string
}>()
</script>
