<template>
  <div class="theme-switcher fixed bottom-6 right-6 z-50">
    <button
      @click="toggleTheme"
      class="theme-btn flex items-center gap-2 px-4 py-3 border-raw border-black transition-all duration-200"
      :class="isDark ? 'bg-acid text-deep-black shadow-hard' : 'bg-off-white text-deep-black shadow-hard'"
      @mouseenter="onHover"
      @mouseleave="onLeave"
    >
      <!-- Dark icon -->
      <svg v-if="theme === 'dark'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
      </svg>

      <!-- Light icon -->
      <svg v-else-if="theme === 'light'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
      </svg>

      <!-- System icon -->
      <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
      </svg>

      <!-- Theme label -->
      <span class="font-space-mono text-xs font-bold uppercase hidden sm:inline">
        {{ themeLabel }}
      </span>

      <!-- Arrow icon -->
      <svg class="w-4 h-4 transition-transform duration-300" :class="{ 'rotate-180': showMenu }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </button>

    <!-- Dropdown menu -->
    <transition
      enter-active-class="transition-all duration-200"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div v-if="showMenu" class="absolute bottom-full right-0 mb-2 flex flex-col gap-2">
        <button
          v-for="t in themes"
          :key="t"
          @click="setTheme(t); showMenu = false"
          class="theme-option flex items-center gap-2 px-4 py-2 border-raw border-black transition-all duration-200"
          :class="[
            theme === t
              ? 'bg-acid text-deep-black shadow-hard'
              : 'bg-off-white text-deep-black shadow-hard hover:shadow-hard-lg hover:-translate-x-0.5 hover:-translate-y-0.5',
            isDark && theme !== t ? '!bg-deep-black !text-white !border-white' : ''
          ]"
        >
          <span class="font-space-mono text-xs font-bold uppercase">{{ t === 'dark' ? '暗色' : t === 'light' ? '亮色' : '跟随系统' }}</span>
          <svg v-if="theme === t" class="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
          </svg>
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { theme, isDark, setTheme, toggleTheme, themes } = useTheme()
const showMenu = ref(false)

const themeLabel = computed(() => {
  switch (theme.value) {
    case 'dark': return '暗色'
    case 'light': return '亮色'
    case 'system': return '系统'
    default: return '暗色'
  }
})

const onHover = () => {
  showMenu.value = true
}

const onLeave = () => {
  // Delay closing to allow moving to menu
  setTimeout(() => {
    showMenu.value = false
  }, 300)
}
</script>

<style scoped>
.theme-switcher {
  font-family: 'Space Mono', monospace;
}

.theme-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 10px 10px 0px 0px #000000;
}

.theme-option:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px 0px #000000;
}

.dark .theme-option:not(.bg-acid) {
  background-color: #0A0A0A;
  color: #FFFFFF;
  border-color: #FFFFFF;
}
</style>
