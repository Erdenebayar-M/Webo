<template>
  <nav class="grid gap-1 p-2">
    <IconButton label="Playground">
      <template #icon>
        <SquareTerminal class="size-5" />
      </template>
    </IconButton>
    <IconButton label="Models">
      <template #icon>
        <Bot class="size-5" />
      </template>
    </IconButton>
    <IconButton label="API">
      <template #icon>
        <Code2 class="size-5" />
      </template>
    </IconButton>
    <IconButton label="Documentation">
      <template #icon>
        <Book class="size-5" />
      </template>
    </IconButton>
    <IconButton label="Setting">
      <template #icon>
        <Settings2 class="size-5" />
      </template>
    </IconButton>
  </nav>
  <nav class="mt-auto grid gap-1 p-2">
    <IconButton label="Help">
      <template #icon>
        <LifeBuoy class="size-5" />
      </template>
    </IconButton>
    <IconButton label="Accounr">
      <template #icon>
        <SquareUser class="size-5" />
      </template>
    </IconButton>
  </nav>
</template>

<script setup lang="ts">
import IconButton from './IconButton.vue'
import { Book, Bot, Code2, LifeBuoy, Settings2, SquareTerminal, SquareUser } from 'lucide-vue-next'
</script>

<style scoped></style>
