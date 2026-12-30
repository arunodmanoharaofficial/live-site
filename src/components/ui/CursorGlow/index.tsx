"use client"
import { useEffect, useRef } from 'react'
import styles from './CursorGlow.module.css'

export default function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = glow.current
    if (!el) return
    const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
    let frame = 0
    let x = 0, y = 0

    const hide = () => {
      cancelAnimationFrame(frame)
      frame = 0
      el.hidden = true
    }
    const draw = () => {
      frame = 0
      el.style.transform = `translate3d(${x}px,${y}px,0)`
      el.hidden = false
    }
    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget || event.relatedTarget instanceof HTMLIFrameElement) hide()
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave)
    window.addEventListener('blur', hide)
    enabled.addEventListener('change', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', hide)
      enabled.removeEventListener('change', hide)
    }
  }, [])

  return <div ref={glow} className={styles.glow} hidden aria-hidden="true" />
}
