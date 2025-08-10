<template>
  <div
    class="dropzone flex items-center justify-center cursor-pointer border-2 border-gray-400 rounded-lg h-auto w-full"
    @dragover.prevent
    @dragenter.prevent="dragActive = true"
    @dragleave="dragActive = false"
    @drop.prevent="handleDrop"
    :class="dragActive ? 'bg-gray-100' : 'bg-white'"
  >
    <p v-if="!imageSrc" class="text-gray-500 text-center">Drag and drop an image here.</p>
    <img v-else :src="imageSrc" alt="Dropped Image" class="h-full w-full object-cover rounded-md" />
  </div>
</template>

<script setup lang="ts">
import { uploadToFirebase } from '@/service'
import { ref, defineProps, defineEmits } from 'vue'
defineProps({
  imageSrc: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:imageSrc']) // Define emit event
const dragActive = ref(false)

const downloadURL = ref<string>('')

const handleDrop = async (event: DragEvent) => {
  dragActive.value = false // Remove drag feedback
  const files = event.dataTransfer?.files // Get the dropped files
  if (files && files.length > 0) {
    const file = files[0] // Handle the first file
    if (file.type.startsWith('image/')) {
      // const imageUrl = URL.createObjectURL(file) // Create URL for preview

      await uploadToFirebase(file, downloadURL)
      emit('update:imageSrc', downloadURL) // Emit the new value to the parent
    } else {
      alert('Please drop a valid image file.')
    }
  }
}
</script>
