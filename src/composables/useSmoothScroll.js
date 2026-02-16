import { onMounted, onUnmounted } from 'vue'
import Lenis from '@studio-freight/lenis'

export function useSmoothScroll() {
  let lenis

  onMounted(() => {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  })

  onUnmounted(() => {
    if (lenis) lenis.destroy()
  })

  return { lenis }
}
