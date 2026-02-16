import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

export function useMagneticButton(element, strength = 0.3) {
  let rect
  let isHovering = false

  const onMouseEnter = () => {
    isHovering = true
    rect = element.getBoundingClientRect()
  }

  const onMouseLeave = () => {
    isHovering = false
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)'
    })
  }

  const onMouseMove = (e) => {
    if (!isHovering) return

    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  onMounted(() => {
    if (element) {
      element.addEventListener('mouseenter', onMouseEnter)
      element.addEventListener('mouseleave', onMouseLeave)
      element.addEventListener('mousemove', onMouseMove)
    }
  })

  onUnmounted(() => {
    if (element) {
      element.removeEventListener('mouseenter', onMouseEnter)
      element.removeEventListener('mouseleave', onMouseLeave)
      element.removeEventListener('mousemove', onMouseMove)
    }
  })

  return {
    onMouseEnter,
    onMouseLeave,
    onMouseMove
  }
}
