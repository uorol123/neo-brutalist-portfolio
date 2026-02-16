<template>
  <div
    ref="cardRef"
    class="card-raw p-6 cursor-pointer group relative overflow-hidden"
    :class="spanClasses"
    @mouseenter="onCardEnter"
    @mouseleave="onCardLeave"
    @mousemove="onCardMove"
  >
    <!-- Project Number -->
    <span class="font-space-mono text-6xl font-bold text-black/10 dark:text-white/10 select-none group-hover:text-black/20 dark:group-hover:text-white/20 transition-colors">
      {{ project.number }}
    </span>

    <!-- Project Info -->
    <div class="mt-4 relative z-10">
      <span class="font-space-mono text-xs text-dark-gray dark:text-gray-400 uppercase tracking-wider">
        {{ project.category }} / {{ project.year }}
      </span>

      <h3 class="font-anton text-3xl md:text-4xl mt-2 mb-3 group-hover:text-acid transition-colors">
        {{ project.title }}
      </h3>

      <p class="font-ibm-plex text-dark-gray dark:text-gray-400 text-sm mb-4">
        {{ project.description }}
      </p>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in project.tags"
          :key="tag"
          class="font-space-mono text-xs px-2 py-1 border-2 border-black/20 dark:border-white/20 text-dark-gray dark:text-gray-400"
        >
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- Hover accent -->
    <div
      class="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity"
      :style="{ background: project.color }"
    ></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import gsap from 'gsap'
import { useTiltEffect } from '@/composables/useMouseParallax'

const props = defineProps({
  project: {
    type: Object,
    required: true
  },
  span: {
    type: String,
    default: 'col-span-1'
  }
})

const cardRef = ref(null)
const spanClasses = props.span

const { tilt, reset } = useTiltEffect(8)

const onCardEnter = () => {
  if (cardRef.value) {
    gsap.to(cardRef.value, {
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out'
    })
  }
}

const onCardLeave = () => {
  if (cardRef.value) {
    reset(cardRef.value)
    gsap.to(cardRef.value, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }
}

const onCardMove = (e) => {
  if (cardRef.value) {
    tilt(cardRef.value, e)
  }
}

defineExpose({ cardRef })
</script>
