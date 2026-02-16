import { ref, watch, onMounted } from 'vue'

const THEME_KEY = 'neo-theme'
const themes = ['dark', 'light', 'system']
const theme = ref('dark')

export function useTheme() {
  const isDark = ref(false)

  // Get system theme preference
  const getSystemTheme = () => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  // Apply theme to document
  const applyTheme = (newTheme) => {
    let actualTheme = newTheme

    if (newTheme === 'system') {
      actualTheme = getSystemTheme()
    }

    isDark.value = actualTheme === 'dark'

    if (actualTheme === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.style.backgroundColor = '#0A0A0A'
      document.documentElement.style.color = '#FFFFFF'
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.style.backgroundColor = '#F5F5F0'
      document.documentElement.style.color = '#0A0A0A'
    }
  }

  // Set theme
  const setTheme = (newTheme) => {
    theme.value = newTheme
    localStorage.setItem(THEME_KEY, newTheme)
    applyTheme(newTheme)
  }

  // Toggle theme (cycles through themes)
  const toggleTheme = () => {
    const currentIndex = themes.indexOf(theme.value)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  // Initialize theme on mount
  onMounted(() => {
    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem(THEME_KEY) || 'dark'
    theme.value = savedTheme
    applyTheme(savedTheme)

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme.value === 'system') {
        applyTheme('system')
      }
    }
    mediaQuery.addEventListener('change', handleChange)

    // Cleanup
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  })

  // Watch for theme changes
  watch(theme, (newTheme) => {
    applyTheme(newTheme)
  })

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
    themes
  }
}
