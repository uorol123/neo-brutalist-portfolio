<template>
  <div class="fixed top-0 left-0 right-0 h-1 z-50">
    <div
      class="h-full bg-acid transition-all duration-150 ease-out origin-left"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrollProgress = ref(0)

const updateScroll = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = scrollTop / docHeight
}

onMounted(() => {
  window.addEventListener('scroll', updateScroll)
  updateScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
})
</script>
