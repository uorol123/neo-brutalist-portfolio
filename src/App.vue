<template>
  <div class="min-h-screen transition-colors duration-300" :class="isDark ? 'bg-deep-black text-white' : 'bg-off-white text-deep-black'">
    <!-- Page Loader -->
    <TheLoader />

    <!-- Scroll Progress -->
    <ScrollProgress />

    <TheHeader />

    <main>
      <TheHero />
      <TheMarquee />

      <!-- Work Section -->
      <section id="work" class="py-24 md:py-32 bg-off-white dark:bg-deep-black text-deep-black dark:text-white relative overflow-hidden">
        <span class="section-number !text-acid/20">01</span>

        <div class="max-w-7xl mx-auto px-6 md:px-12">
          <div class="mb-12">
            <p class="font-space-mono text-acid text-sm mb-4 tracking-widest uppercase">
              [ 精选作品 ]
            </p>
            <h2 class="font-anton text-5xl md:text-7xl heading-animate">
              特色<br><span class="text-acid">项目</span>
            </h2>
          </div>

          <!-- Bento Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              v-for="project in projects"
              :key="project.id"
              :project="project"
              :span="project.id === 1 ? 'md:col-span-2 lg:col-span-2' : ''"
              ref="projectCards"
            />
          </div>
        </div>
      </section>

      <TheAbout />
      <TheContact />
    </main>

    <TheFooter />

    <!-- Theme Switcher -->
    <ThemeSwitcher />

    <!-- Back to Top Button -->
    <BackToTop />
  </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'
import { useCustomCursor } from '@/composables/useCustomCursor'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { useTheme } from '@/composables/useTheme'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import TheHeader from '@/components/TheHeader.vue'
import TheHero from '@/components/TheHero.vue'
import TheMarquee from '@/components/TheMarquee.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import TheAbout from '@/components/TheAbout.vue'
import TheContact from '@/components/TheContact.vue'
import TheFooter from '@/components/TheFooter.vue'
import TheLoader from '@/components/TheLoader.vue'
import ScrollProgress from '@/components/ScrollProgress.vue'
import ThemeSwitcher from '@/components/ThemeSwitcher.vue'
import BackToTop from '@/components/BackToTop.vue'

import { projects } from '@/data/projects'

gsap.registerPlugin(ScrollTrigger)

const projectCards = ref([])

// Initialize theme and provide to all children
const { isDark } = useTheme()
provide('isDark', isDark)

// Initialize composables
useCustomCursor()
useSmoothScroll()

onMounted(() => {
  // Animate project cards on scroll
  if (projectCards.value.length > 0) {
    projectCards.value.forEach((cardRef, index) => {
      if (cardRef.cardRef) {
        gsap.fromTo(cardRef.cardRef,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardRef.cardRef,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            },
            delay: index * 0.1
          }
        )
      }
    })
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    })
  })

  // Add text reveal animation for section headings
  const headings = document.querySelectorAll('.heading-animate')
  headings.forEach(heading => {
    const text = heading.textContent
    heading.innerHTML = ''

    text.split('').forEach((char, i) => {
      const span = document.createElement('span')
      span.textContent = char === ' ' ? '\u00A0' : char
      span.style.display = 'inline-block'
      span.style.opacity = '0'
      span.style.transform = 'translateY(20px)'
      heading.appendChild(span)

      gsap.to(span, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        delay: i * 0.03
      })
    })
  })
})
</script>

<style scoped>
/* Fade in animation for main content */
main {
  animation: fadeIn 0.8s ease-out 0.5s both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
