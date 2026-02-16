import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

export function useMouseParallax(strength = 20) {
  const elements = ref([])

  const mouseX = ref(0)
  const mouseY = ref(0)

  const onMouseMove = (e) => {
    mouseX.value = e.clientX
    mouseY.value = e.clientY

    elements.value.forEach(({ element, speed }) => {
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = (mouseX.value - centerX) / window.innerWidth
      const deltaY = (mouseY.value - centerY) / window.innerHeight

      gsap.to(element, {
        x: deltaX * strength * speed,
        y: deltaY * strength * speed,
        duration: 1,
        ease: 'power2.out'
      })
    })
  }

  const addElement = (element, speed = 1) => {
    if (element && !elements.value.find(e => e.element === element)) {
      elements.value.push({ element, speed })
    }
  }

  const removeElement = (element) => {
    elements.value = elements.value.filter(e => e.element !== element)
  }

  onMounted(() => {
    window.addEventListener('mousemove', onMouseMove)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', onMouseMove)
  })

  return {
    addElement,
    removeElement
  }
}

export function useTiltEffect(strength = 10) {
  const tilt = (element, e) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / centerY * -strength
    const rotateY = (x - centerX) / centerX * strength

    gsap.to(element, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000
    })
  }

  const reset = (element) => {
    gsap.to(element, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    })
  }

  return { tilt, reset }
}
