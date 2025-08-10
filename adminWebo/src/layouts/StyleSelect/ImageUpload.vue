<template>
  <StyleSelectCard title="Image">
    <div class="relative">
      <form @submit.prevent class="cursor-pointer">
        <input
          type="file"
          id="media"
          accept="image/*"
          multiple
          @change="handleFileUpload"
          class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div
          class="flex justify-center items-center w-full h-24 border-2 border-dashed border-gray-500 rounded-lg"
        >
          <section class="text-center flex flex-col items-center">
            <div class="flex items-center"><Upload /></div>
            <p>Upload your images here.</p>
            <p>Minimum file size 50MB</p>
          </section>
        </div>
      </form>
    </div>
    <div class="flex-wrap">
      <UploadedImage
        :image-src="imageSrc"
        :selected-files="selectedFiles"
        @update:remove-items="removeItem"
      />
    </div>
  </StyleSelectCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import StyleSelectCard from './StyleSelectCard.vue'
import UploadedImage from './UploadedImage.vue'
import { Upload } from 'lucide-vue-next'

const form = ref({
  media: {} as File,
})

const imageSrc = ref<string[]>([])

const selectedFiles = ref<File[]>([])

const handleFileUpload = async (e: Event) => {
  const target = e.target as HTMLInputElement
  const files = target.files || (e as DragEvent).dataTransfer?.files
  if (!files?.length) return

  for (let i = 0; i < files.length; i++) {
    selectedFiles.value.push(files[i])

    const src = URL.createObjectURL(files[i])
    imageSrc.value.push(src)
  }

  form.value.media = files[0]
}

const removeItem = (index: number) => {
  imageSrc.value.splice(index, 1)
  selectedFiles.value.splice(index, 1)
}
</script>
