<template>
  <!-- <header class="w-full"> -->
  <!-- <div class="wrapper"> -->
  <!-- <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav> -->
  <!-- <Admin /> -->
  <!-- </div> -->
  <!-- </header> -->
  <div class="grid h-screen w-full pl-[56px]">
    <aside class="inset-y fixed left-0 z-20 flex h-full flex-col border-r">
      <div class="border-b p-2">
        <Button variant="outline" size="icon" aria-label="Home">
          <Triangle class="size-5 fill-foreground" />
        </Button>
      </div>
      <Sidebar />
    </aside>
    <RouterView />
  </div>
  <Toaster />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import Toaster from '@/components/ui/toast/Toaster.vue'
import { Button } from '@/components/ui/button'
import { Triangle } from 'lucide-vue-next'
import Sidebar from './layouts/Sidebar/Sidebar.vue'
</script>
