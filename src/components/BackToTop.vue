<template>
  <transition
    enter-active-class="transition-all duration-300"
    enter-from-class="opacity-0 translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-300"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-4"
  >
    <button
      v-show="isVisible"
      @click="scrollToTop"
      class="fixed bottom-6 left-6 z-50 w-12 h-12 flex items-center justify-center border-raw border-black transition-all duration-200 hover:scale-110"
      :class="isDark ? 'bg-acid text-deep-black shadow-hard' : 'bg-acid text-deep-black shadow-hard-accent'"
      @mouseenter="onHover"
      @mouseleave="onLeave"
    >
      <svg
        ref="arrowRef"
        class="w-6 h-6 transition-transform duration-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    </button>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue'
import gsap from 'gsap'

const isDark = inject('isDark', ref(true))
const isVisible = ref(false)
const arrowRef = ref(null)

const checkScroll = () => {
  isVisible.value = window.scrollY > 500
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const onHover = () => {
  if (arrowRef.value) {
    gsap.to(arrowRef.value, {
      y: -3,
      duration: 0.3,
      ease: 'power2.out'
    })
  }
}

const onLeave = () => {
  if (arrowRef.value) {
    gsap.to(arrowRef.value, {
      y: 0,
      duration: 0.3,
      ease: 'power2.out'
    })
  }
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>
