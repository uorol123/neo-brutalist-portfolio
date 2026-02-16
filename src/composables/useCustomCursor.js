import { onMounted, onUnmounted } from 'vue'

export function useCustomCursor() {
  let cursorDot, cursorCircle

  const moveCursor = (e) => {
    if (!cursorDot || !cursorCircle) return

    const posX = e.clientX
    const posY = e.clientY

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`
    cursorDot.style.top = `${posY}px`

    // Circle follows with delay
    cursorCircle.animate({
      left: `${posX - 16}px`,
      top: `${posY - 16}px`
    }, { duration: 500, fill: 'forwards' })
  }

  const onMouseEnter = () => {
    if (cursorCircle) {
      cursorCircle.style.transform = 'scale(1.5)'
      cursorCircle.style.backgroundColor = '#CCFF00'
    }
  }

  const onMouseLeave = () => {
    if (cursorCircle) {
      cursorCircle.style.transform = 'scale(1)'
      cursorCircle.style.backgroundColor = 'transparent'
    }
  }

  onMounted(() => {
    cursorDot = document.createElement('div')
    cursorDot.className = 'custom-cursor cursor-dot'
    cursorCircle = document.createElement('div')
    cursorCircle.className = 'custom-cursor cursor-circle'

    document.body.appendChild(cursorDot)
    document.body.appendChild(cursorCircle)

    document.addEventListener('mousemove', moveCursor)

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .card-raw')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter)
      el.addEventListener('mouseleave', onMouseLeave)
    })
  })

  onUnmounted(() => {
    document.removeEventListener('mousemove', moveCursor)
    if (cursorDot) cursorDot.remove()
    if (cursorCircle) cursorCircle.remove()
  })

  return { moveCursor, onMouseEnter, onMouseLeave }
}
