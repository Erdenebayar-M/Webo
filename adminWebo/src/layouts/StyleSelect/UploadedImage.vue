<template>
  <div class="flex flex-wrap justify-center space-x-4">
    <div v-for="(src, index) in imageSrc" :key="index" class="relative">
      <div class="border p-2 rounded-lg cursor-pointer hover:scale-105 duration-150">
        <img :src="src" alt="Uploaded Image" class="h-36 w-36 object-cover rounded-lg" />
      </div>
      <div class="absolute top-0 right-0 cursor-pointer hover:scale-105 duration-150">
        <CircleX class="h-6 w-6 bg-white rounded-full" @click="handleRemoveItem(index)" />
      </div>
      <p class="text-center mt-2 truncate w-36">{{ selectedFiles[index].name }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CircleX } from 'lucide-vue-next'

defineProps({
  imageSrc: {
    type: Array as () => string[],
    required: true,
  },
  selectedFiles: {
    type: Array as () => File[],
    required: true,
  },
})

const emit = defineEmits(['update:remove-items'])

const handleRemoveItem = (index: number) => {
  emit('update:remove-items', index)
}
</script>
