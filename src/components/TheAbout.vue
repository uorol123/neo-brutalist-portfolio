<template>
  <section id="about" class="py-24 md:py-32 bg-off-white dark:bg-deep-black text-deep-black dark:text-white relative overflow-hidden">
    <span class="section-number">02</span>

    <div class="max-w-7xl mx-auto px-6 md:px-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        <!-- Left Column -->
        <div>
          <p class="font-space-mono text-acid text-sm mb-4 tracking-widest uppercase">
            [ 关于 ]
          </p>

          <h2 class="font-anton text-5xl md:text-7xl mb-8 leading-tight">
            创意<br>
            <span class="text-acid">开发者</span><br>
            活跃于<br>
            <span class="line-through text-dark-gray dark:text-gray-500">虚拟世界</span>
          </h2>

          <div class="prose prose-lg font-ibm-plex text-dark-gray dark:text-gray-300">
            <p class="mb-6">
              我打造 <span class="bg-acid px-1 font-semibold text-deep-black">数字体验</span>，
              挑战常规，拒绝在 AI 生成的千篇一律中迷失。
            </p>
            <p>
              专注于 <span class="font-semibold">新野兽主义美学</span>、
              动感排版和大胆交互，构建让人真正
              <span class="text-acid font-semibold">记住</span> 的网站。
            </p>
          </div>
        </div>

        <!-- Right Column - Stats -->
        <div class="grid grid-cols-2 gap-6 lg:gap-8">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="border-raw border-black dark:border-white p-6 bg-deep-black dark:bg-off-white text-white dark:text-deep-black"
          >
            <span ref="counterRef" class="font-anton text-5xl md:text-6xl text-acid" :data-target="stat.value">
              0
            </span>
            <span class="font-anton text-3xl text-acid">+</span>
            <p class="font-space-mono text-sm text-gray-400 dark:text-dark-gray mt-2 uppercase tracking-wider">
              {{ stat.label }}
            </p>
          </div>
        </div>
      </div>

      <!-- Skills Tags -->
      <div class="mt-16 border-t-2 border-black dark:border-white pt-12">
        <h3 class="font-syne font-bold text-lg mb-6">技术栈</h3>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="skill in skills"
            :key="skill"
            class="font-space-mono text-sm px-4 py-2 border-2 border-black dark:border-white hover:bg-acid hover:border-black hover:scale-105 transition-all cursor-default"
          >
            {{ skill }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const counterRef = ref(null)

const stats = [
  { label: '完成项目', value: 47 },
  { label: '满意客户', value: 23 },
  { label: '从业年限', value: 5 },
  { label: '获奖次数', value: 12 }
]

const skills = [
  'Vue.js', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS',
  'GSAP', 'Three.js', 'Node.js', 'PostgreSQL', 'Prisma',
  'Figma', 'Webflow', 'Vite', 'Pinia', 'Zustand'
]

onMounted(() => {
  // Animate counters
  const counters = document.querySelectorAll('[data-target]')

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'))

    gsap.to(counter, {
      innerHTML: target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerHTML: 1 },
      scrollTrigger: {
        trigger: counter,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      onUpdate: function() {
        counter.innerHTML = Math.ceil(this.targets()[0].innerHTML)
      }
    })
  })
})
</script>
