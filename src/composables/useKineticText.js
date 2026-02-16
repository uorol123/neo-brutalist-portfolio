import { onMounted, ref } from 'vue'
import gsap from 'gsap'

export function useKineticText() {
  const animateText = (element, delay = 0.02, stagger = 0.03) => {
    if (!element) return

    const text = element.textContent
    element.textContent = ''

    // Create spans for each character
    const chars = text.split('').map(char => {
      const span = document.createElement('span')
      span.className = 'kinetic-char'
      span.textContent = char === ' ' ? '\u00A0' : char
      return span
    })

    chars.forEach(char => element.appendChild(char))

    // Animate in
    gsap.to('.kinetic-char', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: stagger,
      delay: delay
    })
  }

  return { animateText }
}
