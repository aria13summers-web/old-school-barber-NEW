import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number | null>(null)
  const positionRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 })
  const [enabled, setEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  )

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const setEnabledState = () => setEnabled(finePointer.matches)

    finePointer.addEventListener('change', setEnabledState)
    return () => finePointer.removeEventListener('change', setEnabledState)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const cursor = cursorRef.current
    if (!cursor) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const position = positionRef.current

    const render = () => {
      const easing = reducedMotion ? 1 : 0.18
      position.x += (position.targetX - position.x) * easing
      position.y += (position.targetY - position.y) * easing
      cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`

      const stillMoving =
        Math.abs(position.targetX - position.x) > 0.15 ||
        Math.abs(position.targetY - position.y) > 0.15

      frameRef.current = stillMoving ? requestAnimationFrame(render) : null
    }

    const updatePointer = (event: PointerEvent) => {
      position.targetX = event.clientX
      position.targetY = event.clientY
      cursor.classList.add('is-visible')

      if (frameRef.current === null) frameRef.current = requestAnimationFrame(render)

      const interactive = (event.target as Element | null)?.closest(
        'a, button, input, textarea, select, label, [role="button"], [tabindex]:not([tabindex="-1"])',
      )
      cursor.classList.toggle('is-hovering', Boolean(interactive))
    }

    const hideCursor = () => cursor.classList.remove('is-visible')
    const showPointerDown = () => cursor.classList.add('is-pressed')
    const showPointerUp = () => cursor.classList.remove('is-pressed')

    window.addEventListener('pointermove', updatePointer, { passive: true })
    document.addEventListener('pointerleave', hideCursor)
    document.addEventListener('pointerdown', showPointerDown)
    window.addEventListener('pointerup', showPointerUp)

    return () => {
      window.removeEventListener('pointermove', updatePointer)
      document.removeEventListener('pointerleave', hideCursor)
      document.removeEventListener('pointerdown', showPointerDown)
      window.removeEventListener('pointerup', showPointerUp)
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <svg viewBox="0 0 32 32" role="presentation">
        <circle cx="7.5" cy="23.5" r="3.5" />
        <circle cx="24.5" cy="23.5" r="3.5" />
        <path d="M10.1 21.2 22.8 7.1" />
        <path d="M21.9 21.2 9.2 7.1" />
        <path d="M12.2 19.2 16 15.1 19.8 19.2" />
      </svg>
    </div>
  )
}

export default CustomCursor
