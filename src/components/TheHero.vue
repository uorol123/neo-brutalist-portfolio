<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-deep-black dark:bg-deep-black" :class="!isDark ? 'bg-off-white' : ''">
    <!-- Geometric Background Shapes with Parallax -->
    <div
      ref="shape1"
      class="geo-shape w-96 h-96 bg-acid rounded-full top-20 -right-48 blur-3xl opacity-10"
    ></div>
    <div
      ref="shape2"
      class="geo-shape w-64 h-64 border-8 border-acid/20 bottom-32 -left-32 rotate-45"
    ></div>
    <div
      ref="shape3"
      class="geo-shape w-48 h-48 bg-safety-orange/10 top-1/3 right-1/4 rotate-12"
    ></div>

    <div class="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div class="text-center">
        <!-- Small label -->
        <p class="font-space-mono text-acid text-sm md:text-base mb-6 tracking-widest uppercase">
          [ 作品集 2024 ]
        </p>

        <!-- Main Headline -->
        <h1 ref="headlineRef" class="font-anton text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8">
          <span class="block">创意</span>
          <span class="block text-acid">开发者</span>
          <span class="block">设计师</span>
        </h1>

        <!-- Subtitle -->
        <p class="font-ibm-plex text-lg md:text-xl text-gray-400 dark:text-gray-400 max-w-2xl mx-auto mb-12" :class="!isDark ? 'text-dark-gray' : ''">
          打造 <span class="text-acid font-semibold">新野兽主义</span> 数字体验，
          拒绝平庸。活跃于数字领域。
        </p>

        <!-- CTA Buttons with Magnetic Effect -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            ref="cta1"
            href="#work"
            class="btn-brutal"
            @mouseenter="onBtnEnter"
            @mouseleave="onBtnLeave"
            @mousemove="(e) => onBtnMove(e, cta1)"
          >
            查看作品
          </a>
          <a
            ref="cta2"
            href="#contact"
            class="font-space-mono text-sm hover:text-acid transition-colors flex items-center gap-2 group"
          >
            <span>开始合作</span>
            <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
      <span class="font-space-mono text-xs text-gray-500">滚动</span>
      <div class="w-px h-12 bg-gradient-to-b from-acid to-transparent animate-pulse"></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { useMouseParallax } from '@/composables/useMouseParallax'
import gsap from 'gsap'

const headlineRef = ref(null)
const shape1 = ref(null)
const shape2 = ref(null)
const shape3 = ref(null)
const cta1 = ref(null)
const cta2 = ref(null)

const isDark = inject('isDark', ref(true))

const { addElement } = useMouseParallax(30)

onMounted(() => {
  // Add parallax elements
  if (shape1.value) addElement(shape1.value, 1.5)
  if (shape2.value) addElement(shape2.value, 0.8)
  if (shape3.value) addElement(shape3.value, 1.2)

  // Animate headline words
  if (headlineRef.value) {
    const words = headlineRef.value.querySelectorAll('span')
    gsap.fromTo(words,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.15,
        delay: 0.2
      }
    )
  }

  // Animate geometric shapes
  const shapes = [shape1.value, shape2.value, shape3.value].filter(Boolean)
  gsap.fromTo(shapes,
    { scale: 0, rotation: -180, opacity: 0 },
    {
      scale: 1,
      rotation: (i) => i * 45,
      opacity: 0.8,
      duration: 1.5,
      ease: 'elastic.out(1, 0.5)',
      stagger: 0.2,
      delay: 0.5
    }
  )
})

// Magnetic button effect
const onBtnEnter = (e) => {
  gsap.to(e.target, {
    scale: 1.05,
    duration: 0.3
  })
}

const onBtnLeave = (e) => {
  gsap.to(e.target, {
    x: 0,
    y: 0,
    scale: 1,
    duration: 0.5,
    ease: 'elastic.out(1, 0.3)'
  })
}

const onBtnMove = (e, element) => {
  const rect = element.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2

  gsap.to(element, {
    x: x * 0.3,
    y: y * 0.3,
    duration: 0.3,
    ease: 'power2.out'
  })
}
</script>
