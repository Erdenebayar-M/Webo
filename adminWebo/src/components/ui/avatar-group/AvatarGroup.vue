<template>
  <div class="flex -space-x-4">
    <!-- Avatar with initials -->
    <Avatar
      v-for="(color, index) in colors"
      :key="index"
      class="w-10 h-10 border-2 border-white"
      :style="{ background: color }"
    ></Avatar>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { Avatar } from '../avatar'
defineProps({
  colors: {
    type: Object as () => { primary: string; secondary: string; tertiary: string },
    required: true,
  },
})
</script>
