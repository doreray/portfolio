import { useEffect, useRef } from 'react'
import './RocketCursor.css'

function RocketCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let previousX: number | null = null
    let previousY: number | null = null
    let previousTime = 0
    let targetX = 0
    let targetY = 0
    let renderX = 0
    let renderY = 0
    let currentSpeed = 0
    let animationFrame = 0
    let angle = 0
    let targetAngle = 0
    let isHovering = false

    const animate = () => {
      renderX += (targetX - renderX) * 0.24
      renderY += (targetY - renderY) * 0.24

      let angleDifference = targetAngle - angle
      while (angleDifference > 180) angleDifference -= 360
      while (angleDifference < -180) angleDifference += 360
      angle += angleDifference * 0.42

      cursor.style.left = `${renderX}px`
      cursor.style.top = `${renderY}px`
      const hoverTilt = isHovering ? 12 : 0
      const hoverScale = isHovering ? 0.72 : 1
      cursor.style.transform = `translate(-50%, -50%) rotate(${angle + hoverTilt}deg) scale(${hoverScale})`

      currentSpeed *= 0.88
      const intensity = Math.min(currentSpeed / 1.8, 1)
      cursor.style.setProperty('--flame-length', `${8 + intensity * 30}px`)
      cursor.style.setProperty('--flame-scale', `${0.35 + intensity * 0.65}`)
      cursor.classList.toggle('is-moving', intensity > 0.08)

      animationFrame = window.requestAnimationFrame(animate)
    }

    const handlePointerMove = (event: PointerEvent) => {
      const interactiveSelector = 'a, button, input, textarea, select, [role="button"], [data-cursor-hover]'
      const elementAtPointer = document.elementFromPoint(event.clientX, event.clientY)
      const nextHoverState = Boolean(elementAtPointer?.closest(interactiveSelector))

      if (nextHoverState !== isHovering) {
        isHovering = nextHoverState
        cursor.classList.toggle('is-hovering', isHovering)
      }

      if (previousX === null || previousY === null) {
        targetX = renderX = event.clientX
        targetY = renderY = event.clientY
        previousX = event.clientX
        previousY = event.clientY
        previousTime = performance.now()
        cursor.style.opacity = '1'
        return
      }

      targetX = event.clientX
      targetY = event.clientY
      cursor.style.opacity = '1'

      const now = performance.now()
      const deltaX = event.clientX - previousX
      const deltaY = event.clientY - previousY
      const distance = Math.hypot(deltaX, deltaY)
      const elapsed = previousTime ? now - previousTime : 16

      if (distance > 1.5) {
        targetAngle = (Math.atan2(deltaY, deltaX) * 180) / Math.PI + 90
      }

      if (previousTime) {
        currentSpeed = Math.max(currentSpeed * 0.25, distance / Math.max(elapsed, 1))
      }

      previousX = event.clientX
      previousY = event.clientY
      previousTime = now
    }

    const handlePointerLeave = () => {
      cursor.style.opacity = '0'
    }
    const handlePointerEnter = () => {
      cursor.style.opacity = '1'
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.documentElement.addEventListener('mouseleave', handlePointerLeave)
    document.documentElement.addEventListener('mouseenter', handlePointerEnter)
    animationFrame = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave)
      document.documentElement.removeEventListener('mouseenter', handlePointerEnter)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div ref={cursorRef} className="rocket-cursor" aria-hidden="true">
      <span className="rocket-flame rocket-flame-outer" />
      <span className="rocket-flame rocket-flame-inner" />
      <svg className="rocket-body" viewBox="0 0 64 64">
        {/* Body */}
        <path className="rocket-shell" d="M32 4C18 16 17 35 23 47h18C47 35 46 16 32 4Z" fill="#eef4ed" stroke="#080b0a" strokeWidth="3" />
        {/* Window */}
        <circle className="rocket-window" cx="32" cy="24" r="7" fill="#78ffd6" stroke="#080b0a" strokeWidth="3" />
        {/* Wings */}
        <path className="rocket-wings" d="M22 38 10 52l15-5M42 38l12 14-15-5" fill="#f01010" stroke="#080b0a" strokeWidth="3" strokeLinejoin="round" />
        {/* Exhaust */}
        <path d="M27 47h10v8H27z" fill="#aeb9b1" stroke="#080b0a" strokeWidth="3" />
      </svg>
    </div>
  )
}

export default RocketCursor
