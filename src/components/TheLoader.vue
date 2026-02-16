<template>
  <transition
    enter-active-class="transition-all duration-500"
    enter-from-class="opacity-100"
    enter-to-class="opacity-0"
    leave-active-class="transition-all duration-300"
    leave-from-class="opacity-0"
    leave-to-class="opacity-100"
  >
    <div
      v-if="isLoading"
      class="fixed inset-0 z-[10000] bg-deep-black dark:bg-deep-black flex items-center justify-center"
      :class="!isDark ? 'bg-off-white' : ''"
    >
      <div class="text-center">
        <p class="font-anton text-6xl md:text-8xl text-acid tracking-wider">
          新极<span class="text-white">.</span>
        </p>
        <div class="mt-8 w-48 h-1 bg-white/10 dark:bg-white/10 mx-auto overflow-hidden">
          <div
            class="h-full bg-acid transition-all duration-300 ease-out"
            :style="{ width: progress + '%' }"
          ></div>
        </div>
        <p class="font-space-mono text-xs text-white/50 mt-4">{{ progress }}%</p>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { inject } from 'vue'

const isLoading = ref(true)
const progress = ref(0)
const isDark = inject('isDark', ref(true))

onMounted(() => {
  // Simulate loading progress
  const interval = setInterval(() => {
    if (progress.value < 90) {
      progress.value += Math.random() * 30
    } else {
      progress.value = 100
      clearInterval(interval)
      setTimeout(() => {
        isLoading.value = false
      }, 300)
    }
  }, 200)

  // Fallback: ensure loader hides after 3 seconds
  setTimeout(() => {
    isLoading.value = false
    clearInterval(interval)
  }, 3000)
})
</script>
