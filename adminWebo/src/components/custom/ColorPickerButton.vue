<script setup lang="ts">
defineProps<{ background: string }>()
</script>

<template>
  <div
    class="p-0.5 rounded-md relative !bg-cover !bg-center transition-all"
    :style="{ background }"
  >
    <div class="bg-popover/80 rounded-md p-1 text-xs text-center">
      <slot />
    </div>
  </div>
</template>

<style scoped></style>
