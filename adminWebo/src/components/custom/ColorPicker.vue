<script lang="ts" setup>
import { defineProps, defineEmits, computed } from 'vue'
import Button from '../ui/button/Button.vue'
import { Paintbrush } from 'lucide-vue-next'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'

const solids = [
  // Grayscale
  '#FFFFFF',
  '#F8F9FA',
  '#F1F3F5',
  '#E9ECEF',
  '#DEE2E6',
  '#CED4DA',
  '#ADB5BD',
  '#6C757D',
  '#495057',
  '#343A40',
  '#212529',
  '#000000',

  // Reds
  '#FFEBEE',
  '#FFCDD2',
  '#EF9A9A',
  '#E57373',
  '#EF5350',
  '#F44336',
  '#E53935',
  '#D32F2F',
  '#C62828',
  '#B71C1C',

  // Pinks
  '#FCE4EC',
  '#F8BBD0',
  '#F48FB1',
  '#F06292',
  '#EC407A',
  '#E91E63',
  '#D81B60',
  '#C2185B',
  '#AD1457',
  '#880E4F',

  // Purples
  '#F3E5F5',
  '#E1BEE7',
  '#CE93D8',
  '#BA68C8',
  '#AB47BC',
  '#9C27B0',
  '#8E24AA',
  '#7B1FA2',
  '#6A1B9A',
  '#4A148C',

  // Deep Purples
  '#EDE7F6',
  '#D1C4E9',
  '#B39DDB',
  '#9575CD',
  '#7E57C2',
  '#673AB7',
  '#5E35B1',
  '#512DA8',
  '#4527A0',
  '#311B92',

  // Blues
  '#E3F2FD',
  '#BBDEFB',
  '#90CAF9',
  '#64B5F6',
  '#42A5F5',
  '#2196F3',
  '#1E88E5',
  '#1976D2',
  '#1565C0',
  '#0D47A1',

  // Light Blues
  '#E1F5FE',
  '#B3E5FC',
  '#81D4FA',
  '#4FC3F7',
  '#29B6F6',
  '#03A9F4',
  '#039BE5',
  '#0288D1',
  '#0277BD',
  '#01579B',

  // Cyans
  '#E0F7FA',
  '#B2EBF2',
  '#80DEEA',
  '#4DD0E1',
  '#26C6DA',
  '#00BCD4',
  '#00ACC1',
  '#0097A7',
  '#00838F',
  '#006064',

  // Greens
  '#E8F5E9',
  '#C8E6C9',
  '#A5D6A7',
  '#81C784',
  '#66BB6A',
  '#4CAF50',
  '#43A047',
  '#388E3C',
  '#2E7D32',
  '#1B5E20',

  // Light Greens
  '#F1F8E9',
  '#DCEDC8',
  '#C5E1A5',
  '#AED581',
  '#9CCC65',
  '#8BC34A',
  '#7CB342',
  '#689F38',
  '#558B2F',
  '#33691E',

  // Yellows
  '#FFFDE7',
  '#FFF9C4',
  '#FFF59D',
  '#FFF176',
  '#FFEE58',
  '#FFEB3B',
  '#FDD835',
  '#FBC02D',
  '#F9A825',
  '#F57F17',

  // Ambers
  '#FFF8E1',
  '#FFECB3',
  '#FFE082',
  '#FFD54F',
  '#FFCA28',
  '#FFC107',
  '#FFB300',
  '#FFA000',
  '#FF8F00',
  '#FF6F00',

  // Oranges
  '#FFF3E0',
  '#FFE0B2',
  '#FFCC80',
  '#FFB74D',
  '#FFA726',
  '#FF9800',
  '#FB8C00',
  '#F57C00',
  '#EF6C00',
  '#E65100',

  // Browns
  '#EFEBE9',
  '#D7CCC8',
  '#BCAAA4',
  '#A1887F',
  '#8D6E63',
  '#795548',
  '#6D4C41',
  '#5D4037',
  '#4E342E',
  '#3E2723',
]

const gradients = [
  'linear-gradient(to top left,#accbee,#e7f0fd)',
  'linear-gradient(to top left,#d5d4d0,#d5d4d0,#eeeeec)',
  'linear-gradient(to top left,#000000,#434343)',
  'linear-gradient(to top left,#09203f,#537895)',
  'linear-gradient(to top left,#AC32E4,#7918F2,#4801FF)',
  'linear-gradient(to top left,#f953c6,#b91d73)',
  'linear-gradient(to top left,#ee0979,#ff6a00)',
  'linear-gradient(to top left,#F00000,#DC281E)',
  'linear-gradient(to top left,#00c6ff,#0072ff)',
  'linear-gradient(to top left,#4facfe,#00f2fe)',
  'linear-gradient(to top left,#0ba360,#3cba92)',
  'linear-gradient(to top left,#FDFC47,#24FE41)',
  'linear-gradient(to top left,#8a2be2,#0000cd,#228b22,#ccff00)',
  'linear-gradient(to top left,#40E0D0,#FF8C00,#FF0080)',
  'linear-gradient(to top left,#fcc5e4,#fda34b,#ff7882,#c8699e,#7046aa,#0c1db8,#020f75)',
  'linear-gradient(to top left,#ff75c3,#ffa647,#ffe83f,#9fff5b,#70e2ff,#cd93ff)',
  'linear-gradient(to top left,#FF7E5F,#FEB47B)',
  'linear-gradient(to top left,#24C6DC,#514A9D)',
  'linear-gradient(to top left,#8360C3,#2EBF91)',
  'linear-gradient(to top left,#FF0099,#493240)',
  'linear-gradient(to top left, #ff7f50, #ff6347)', // Coral gradient
  'linear-gradient(to top left, #8a2be2, #ff69b4)', // Purple-Pink gradient
  'linear-gradient(to top left, #2af598, #009efd)', // Green to Blue gradient
  'linear-gradient(to top left, #fcb045, #fd1d1d, #833ab4)', // Sunset colors
  'linear-gradient(to top left, #00b4db, #0083b0)', // Blue tones gradient
  'linear-gradient(to top left, #e65c00, #F9D423)', // Orange to yellow gradient
  'linear-gradient(to top left, #a1c4fd, #c2e9fb)', // Light Blue gradient
  'linear-gradient(to top left, #ffecd2, #fcb69f)', // Peach gradient
  'linear-gradient(to top left, #d4d2cd, #9299a8)', // Soft Gray gradient
  'linear-gradient(to top left, #4e4376, #2b5876)', // Dark Purple to Blue gradient
  'linear-gradient(to top left, #ffafbd, #ffc3a0)', // Pink and Peach gradient
  'linear-gradient(to top left, #00c6ff, #0072ff, #00f2fe)', // Cool Blues gradient
  'linear-gradient(to top left, #8e2de2, #4a00e0)', // Violet gradient
  'linear-gradient(to top left, #f857a6, #ff5858)', // Hot pink gradient
  'linear-gradient(to top left, #d7d2cc, #304352)', // Soft Teal Gradient
  'linear-gradient(to top left, #ff6a00, #ee0979)', // Bold Red-Pink gradient
  'linear-gradient(to top left, #e1eec3, #f05053)', // Fresh Green to Red gradient
  'linear-gradient(to top left, #ff5f6d, #ffc3a0)', // Soft Red to Peach gradient
  'linear-gradient(to top left, #0072ff, #00c6ff)', // Classic Blue gradient
  'linear-gradient(to top left, #ffd89b, #19547b)', // Warm Yellow to Blue gradient
  'linear-gradient(to top left, #00d2ff, #3a7bd5)', // Sky Blue gradient
  'linear-gradient(to top left, #0f2027, #2c5364, #203a43)', // Dark Ocean gradient
  'linear-gradient(to top left, #00c6ff, #0072ff, #00f2fe)', // Aqua gradient
  'linear-gradient(to top left, #000000, #434343)', // Black and Gray gradient
  'linear-gradient(to top left, #fffbd5, #b20a2f)', // Cream to Red gradient
  'linear-gradient(to top left, #6a11cb, #2575fc)', // Purple to Blue gradient
  'linear-gradient(to top left, #4b6cb7, #182848)', // Blue gradient
  'linear-gradient(to top left, #ff9a9e, #fecfef)', // Light Pink gradient
]

const props = defineProps({
  selectedColor: {
    type: String,
    default: '',
  },
  selectedKey: {
    type: String,
    default: '',
  },
  className: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:selectedColor'])

const setSelectedColor = (key: string, value: string) => {
  emit('update:selectedColor', value)
}

const defaultTab = computed(() => {
  if (props.selectedColor.includes('gradient')) return 'gradient'
  return 'solid'
})

</script>

<template>
  <Popover>
    <PopoverTrigger class="w-fit h-fit">
      <Button
        variant="outline"
        type="button"
        :class="[
          !props.selectedColor && 'text-muted-foreground',
          className,
          'justify-start text-left font-normal',
        ]"
      >
        <div class="w-full flex items-center gap-2">
          <div
            v-if="props.selectedColor"
            class="h-4 w-4 rounded !bg-center !bg-cover transition-all"
            :style="{ background: props.selectedColor }"
          ></div>
          <template v-else>
            <Paintbrush class="h-4 w-4" />
          </template>
          <div class="truncate flex-1">
            {{ props.selectedColor.substring(0, 10) || 'Pick a color' }}
          </div>
        </div>
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-64">
      <Tabs :defaultValue="defaultTab" class="w-full">
        <TabsList class="w-full mb-4">
          <TabsTrigger value="solid" class="flex-1">Solid</TabsTrigger>
          <TabsTrigger value="gradient" class="flex-1">Gradient</TabsTrigger>
        </TabsList>

        <TabsContent value="solid" class="flex flex-wrap gap-1 mt-0">
          <div
            v-for="s in solids"
            :key="s"
            :style="{ background: s }"
            class="rounded-md h-6 w-6 cursor-pointer active:scale-105"
            @click="setSelectedColor(selectedKey, s)"
          ></div>
        </TabsContent>

        <TabsContent value="gradient" class="mt-0">
          <div class="flex flex-wrap gap-1 mb-2">
            <div
              v-for="g in gradients"
              :key="g"
              :style="{ background: g }"
              class="rounded-md h-6 w-6 cursor-pointer active:scale-105"
              @click="setSelectedColor(selectedKey, g)"
            ></div>
          </div>
        </TabsContent>

        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    </PopoverContent>
  </Popover>
</template>
