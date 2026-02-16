<template>
  <section id="contact" class="py-24 md:py-32 bg-deep-black dark:bg-deep-black text-white relative overflow-hidden" :class="!isDark ? 'bg-off-white !text-deep-black' : ''">
    <!-- Background decoration -->
    <div class="absolute top-0 right-0 w-1/2 h-full bg-acid/5 skew-x-12"></div>

    <div class="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div class="text-center mb-16">
        <p class="font-space-mono text-acid text-sm mb-4 tracking-widest uppercase">
          [ 联系 ]
        </p>
        <h2 class="font-anton text-5xl md:text-7xl">
          让我们 <span class="text-acid">合作</span><br>创造精彩
        </h2>
      </div>

      <!-- Giant Email CTA -->
      <div class="text-center mb-16">
        <a
          href="mailto:hello@neo.dev"
          class="inline-block font-anton text-4xl md:text-6xl lg:text-7xl hover:text-acid transition-colors relative group"
        >
          HELLO@NEO.DEV
          <span class="absolute -bottom-2 left-0 w-0 h-2 bg-acid group-hover:w-full transition-all duration-300"></span>
        </a>
      </div>

      <!-- Social Links -->
      <div class="flex flex-col sm:flex-row justify-center items-center gap-6">
        <a
          v-for="social in socials"
          :key="social.name"
          :href="social.url"
          class="btn-brutal text-center min-w-[200px]"
        >
          {{ social.name }}
        </a>
      </div>

      <!-- Availability -->
      <div class="mt-16 text-center">
        <p class="font-space-mono text-sm text-gray-400">
          <span class="inline-block w-2 h-2 bg-acid rounded-full mr-2 animate-pulse"></span>
          接受自由项目委托
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject, ref } from 'vue'

const isDark = inject('isDark', ref(true))

const socials = [
  { name: 'GitHub', url: '#' },
  { name: 'Twitter', url: '#' },
  { name: 'LinkedIn', url: '#' },
  { name: 'Dribbble', url: '#' }
]
</script>
