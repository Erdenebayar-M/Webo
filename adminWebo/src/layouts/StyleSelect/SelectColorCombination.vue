<template>
  <Carousel class="relative w-full max-w-sm" :opts="{ align: 'start' }">
    <CarouselContent class="ml-3 py-1 flex items-center">
      <CarouselItem
        v-for="(colorArray, key) in colorArrays"
        :key="key"
        class="pl-1 md:basis-1/2 lg:basis-1/3"
      >
        <div
          @click="handleClick(key)"
          class="w-fit active:scale-105 duration-100"
          :class="[
            clickedElement === key ? 'p-1 border-2 border-blue-500 rounded-full' : '',
            'p-1 duration-100 ease-in-out hover:border-2 hover:border-blue-500 hover:rounded-full hover:cursor-pointer transition-all',
          ]"
        >
          <AvatarGroup :colors="colorArray" />
        </div>
      </CarouselItem>
    </CarouselContent>
  </Carousel>
</template>

<script setup lang="ts">
import { Carousel, CarouselItem, CarouselContent } from '@/components/ui/carousel'
import AvatarGroup from '@/components/ui/avatar-group/AvatarGroup.vue'
import { ref, defineEmits } from 'vue'
const clickedElement = ref(0)

const emit = defineEmits(['update:selectedColor'])
const handleClick = (index: number) => {
  clickedElement.value = index
  emit('update:selectedColor', {
    primary: colorArrays[index].primary,
    secondary: colorArrays[index].secondary,
    tertiary: colorArrays[index].tertiary,
  })
}
const colorArrays = [
  {
    primary: '#2563EB', // Royal Blue
    secondary: '#60A5FA', // Light Blue
    tertiary: '#1E3A8A', // Navy Blue
  },
  {
    primary: '#1D4ED8', // Deep Blue
    secondary: '#3B82F6', // Sky Blue
    tertiary: '#1E293B', // Dark Gray-Blue
  },
  {
    primary: '#F97316', // Vibrant Orange
    secondary: '#FDBA74', // Soft Orange
    tertiary: '#78350F', // Burnt Orange
  },
  {
    primary: '#9333EA', // Amethyst Purple
    secondary: '#C084FC', // Lavender Purple
    tertiary: '#4C1D95', // Deep Purple
  },
  {
    primary: '#E11D48', // Crimson Red
    secondary: '#F43F5E', // Rosy Pink
    tertiary: '#9F1239', // Dark Burgundy
  },
  {
    primary: '#059669', // Teal Green
    secondary: '#34D399', // Soft Mint
    tertiary: '#065F46', // Deep Teal
  },
  {
    primary: '#3B82F6', // Bright Blue
    secondary: '#93C5FD', // Sky Blue
    tertiary: '#1E3A8A', // Navy Blue
  },
  {
    primary: '#D946EF', // Fuchsia Pink
    secondary: '#F472B6', // Bubblegum Pink
    tertiary: '#BE185D', // Raspberry Red
  },
  {
    primary: '#14B8A6', // Turquoise
    secondary: '#5EEAD4', // Aqua Mint
    tertiary: '#0F766E', // Deep Turquoise
  },
  {
    primary: '#0EA5E9', // Cyan
    secondary: '#38BDF8', // Light Cyan
    tertiary: '#075985', // Navy Cyan
  },
  {
    primary: '#FACC15', // Golden Yellow
    secondary: '#FDE047', // Pale Yellow
    tertiary: '#B45309', // Mustard
  },
  {
    primary: '#16A34A', // Forest Green
    secondary: '#4ADE80', // Spring Green
    tertiary: '#166534', // Deep Green
  },
  {
    primary: '#FB923C', // Tangerine
    secondary: '#FDBA74', // Peach
    tertiary: '#EA580C', // Deep Orange
  },
  {
    primary: '#8B5CF6', // Violet
    secondary: '#A78BFA', // Lavender
    tertiary: '#6D28D9', // Deep Violet
  },
  {
    primary: '#A855F7', // Orchid
    secondary: '#C084FC', // Soft Lavender
    tertiary: '#6B21A8', // Plum Purple
  },
  {
    primary: 'linear-gradient(to right, #1E3A8A 20%, #2563EB 80%)', // Deep Blue to Royal Blue with stronger transition
    secondary: 'linear-gradient(to right, #60A5FA 30%, #93C5FD 70%)', // Light Blue to Sky Blue with a gentle fade
    tertiary: 'linear-gradient(to right, #1E293B, #334155)', // Dark Gray-Blue to Slate (unchanged for deep tone)
  },
  {
    primary: 'linear-gradient(to right, #D97706 10%, #F59E0B 90%)', // Amber to Yellow-Orange with a rich gradient
    secondary: 'linear-gradient(to right, #FBBF24 20%, #FCD34D 80%)', // Light Amber to Yellow with a glowing effect
    tertiary: 'linear-gradient(to right, #78350F, #9A3412 60%)', // Burnt Orange to Deep Orange (adjusted for a deeper contrast)
  },
  {
    primary: 'linear-gradient(to right, #9333EA 30%, #A855F7 70%)', // Violet to Orchid with a vibrant mix
    secondary: 'linear-gradient(to right, #C084FC 25%, #E0B6FF 75%)', // Lavender to Soft Lavender (more fluid)
    tertiary: 'linear-gradient(to right, #4C1D95, #6B21A8 55%)', // Deep Purple to Plum (gradual deepening)
  },
  {
    primary: 'linear-gradient(to right, #E11D48 15%, #F43F5E 85%)', // Crimson Red to Rosy Pink with a bold contrast
    secondary: 'linear-gradient(to right, #F87171 20%, #FCA5A5 80%)', // Coral to Soft Pink (brightened)
    tertiary: 'linear-gradient(to right, #9F1239, #BE185D 65%)', // Dark Burgundy to Raspberry (stronger focus)
  },
  {
    primary: 'linear-gradient(to right, #059669 10%, #10B981 90%)', // Teal Green to Emerald with bold transition
    secondary: 'linear-gradient(to right, #34D399 25%, #6EE7B7 75%)', // Soft Mint to Aqua (flowing and soft)
    tertiary: 'linear-gradient(to right, #065F46, #14532D 50%)', // Deep Teal to Forest Green (smooth, darkened)
  },
  {
    primary: 'linear-gradient(to right, #3B82F6 10%, #60A5FA 90%)', // Bright Blue to Sky Blue with intense light
    secondary: 'linear-gradient(to right, #93C5FD 25%, #BFDBFE 75%)', // Sky Blue to Pale Blue (fading soft)
    tertiary: 'linear-gradient(to right, #1E3A8A, #1E40AF 70%)', // Navy Blue to Deep Blue (darker base)
  },
  {
    primary: 'linear-gradient(to right, #F43F5E 20%, #FB7185 80%)', // Rose to Blush Pink with smooth fading
    secondary: 'linear-gradient(to right, #FDB4BF 20%, #FECDD3 80%)', // Light Pink to Pale Pink (subtle)
    tertiary: 'linear-gradient(to right, #9F1239, #BE185D 50%)', // Burgundy to Deep Red (more intense)
  },
  {
    primary: 'linear-gradient(to right, #14B8A6 15%, #2DD4BF 85%)', // Turquoise to Aqua with strong highlights
    secondary: 'linear-gradient(to right, #5EEAD4 30%, #99F6E4 70%)', // Aqua to Light Mint (gradual)
    tertiary: 'linear-gradient(to right, #0F766E, #115E59 60%)', // Deep Turquoise to Greenish Blue (balanced)
  },
  {
    primary: 'linear-gradient(to right, #0EA5E9 10%, #38BDF8 90%)', // Cyan to Light Cyan with lighter fades
    secondary: 'linear-gradient(to right, #67E8F9 25%, #A5F3FC 75%)', // Light Cyan to Pale Aqua (gentle mix)
    tertiary: 'linear-gradient(to right, #075985, #0C4A6E 50%)', // Navy Cyan to Deep Cyan (cooler tone)
  },
  {
    primary: 'linear-gradient(to right, #FACC15 15%, #FDE047 85%)', // Golden Yellow to Light Yellow with emphasis on light
    secondary: 'linear-gradient(to right, #FCD34D 25%, #FCE7F3 75%)', // Yellow to Soft Peach (softer)
    tertiary: 'linear-gradient(to right, #B45309, #D97706 50%)', // Mustard to Amber (darker)
  },
  {
    primary: 'linear-gradient(to right, #FB923C 20%, #FDBA74 80%)', // Tangerine to Light Peach with depth
    secondary: 'linear-gradient(to right, #F59E0B 25%, #FCD34D 75%)', // Yellow-Orange to Golden Yellow (smooth transition)
    tertiary: 'linear-gradient(to right, #EA580C, #C2410C 60%)', // Deep Orange to Rust (richer hue)
  },
  {
    primary: 'linear-gradient(to right, #8B5CF6 30%, #A78BFA 70%)', // Violet to Lavender (brighter)
    secondary: 'linear-gradient(to right, #C4B5FD 20%, #E0CFFF 80%)', // Pale Violet to Soft Purple (gentle)
    tertiary: 'linear-gradient(to right, #6D28D9, #4C1D95 55%)', // Deep Violet to Purple (richer)
  },
  {
    primary: 'linear-gradient(to right, #16A34A 10%, #22C55E 90%)', // Forest Green to Emerald (stronger transition)
    secondary: 'linear-gradient(to right, #4ADE80 20%, #86EFAC 80%)', // Spring Green to Light Mint (smooth)
    tertiary: 'linear-gradient(to right, #166534, #14532D 60%)', // Deep Green to Forest Green (even transition)
  },
  {
    primary: 'linear-gradient(to right, #A855F7 25%, #C084FC 75%)', // Orchid to Lavender (balanced gradient)
    secondary: 'linear-gradient(to right, #D8B4FE 20%, #EBD5FD 80%)', // Pale Lavender to White Lavender (soft)
    tertiary: 'linear-gradient(to right, #6B21A8, #4C1D95 50%)', // Plum Purple to Deep Purple (fading deep)
  },
]
</script>
