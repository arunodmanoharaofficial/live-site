"use client";
import { useEffect, useRef } from 'react'
import styles from './CursorGlow.module.css'

export default function CursorGlow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const dotRef      = useRef<HTMLDivElement>(null)
  const ringRef     = useRef<HTMLDivElement>(null)
  const glowRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced    = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (reduced || !hasPointer) return

    const container = containerRef.current
    const dot  = dotRef.current
    const ring = ringRef.current
    const glow = glowRef.current
    if (!container || !dot || !ring) return

    let cx = 0, cy = 0, rx = 0, ry = 0
    let raf = 0, previous = 0, lastParticleTs = 0
    let visible = false, moved = false
    let clickTimer = 0
    const pool = Array.from({length: 32}, () => {
      const particle = document.createElement('div')
      particle.className = styles.particle
      container.appendChild(particle)
      return particle
    })
    let particleIndex = 0

    /* ── Particle factory ──────────────────────────────── */
    const spawnParticles = (x: number, y: number, count = 1) => {
      for (let i = 0; i < count; i++) {
        const p = pool[particleIndex++ % pool.length]
        p.getAnimations().forEach(animation => animation.cancel())

        const angle  = Math.random() * Math.PI * 2
        const dist   = Math.random() * 36 + 8
        const dur    = Math.random() * 450 + 350
        const size   = Math.random() * 3.5 + 1
        const rand   = Math.random()
        const color  = rand > 0.93 ? '#ffffff'
                     : rand > 0.78 ? '#00d4ff'
                     : '#00ff9f'
        const tx = Math.cos(angle) * dist
        const ty = Math.sin(angle) * dist

        p.style.cssText = `
          width:${size}px;height:${size}px;
          background:${color};
          box-shadow:0 0 ${size * 2}px ${color};
        `

        p.animate([
          {
            opacity: 0.9,
            transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%)) scale(1)`
          },
          {
            opacity: 0,
            transform: `translate(calc(${x + tx}px - 50%), calc(${y + ty}px - 50%)) scale(0.15)`
          }
        ], { duration: dur, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' })

      }
    }

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`
    }

    const frame = (ts: number) => {
      raf = 0
      // Time-based damping, capped so the ring cannot drift far from the dot.
      const distance = Math.hypot(rx-cx, ry-cy)
      const lag = Math.min(15, distance * Math.exp(-Math.max(0, ts-previous)/30))
      previous = ts
      const fraction = lag < .2 ? 0 : lag / distance
      rx = cx + (rx-cx)*fraction
      ry = cy + (ry-cy)*fraction
      place(ring,rx,ry)
      if (moved && ts-lastParticleTs >= 48) {
        spawnParticles(cx,cy)
        lastParticleTs = ts
      }
      moved = false
      if (fraction) raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cx = e.clientX
      cy = e.clientY
      if (!visible) {
        visible = true
        rx = cx
        ry = cy
        place(ring,rx,ry)
        container.hidden = false
        document.documentElement.classList.add('no-cursor')
      }
      place(dot,cx,cy)
      if (glow) place(glow,cx,cy)
      moved = true
      if (!raf) {
        previous = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const hide = () => {
      visible = false
      container.hidden = true
      document.documentElement.classList.remove('no-cursor')
      cancelAnimationFrame(raf)
      raf = 0
    }
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget || e.relatedTarget instanceof HTMLIFrameElement) hide()
    }

    const setHover = (on: boolean) => {
      dot.classList.toggle(styles.dotHover, on)
      ring.classList.toggle(styles.ringHover, on)
    }

    const onClick = (e: MouseEvent) => {
      // Click burst: shrink ring + spray 10 particles
      ring.classList.add(styles.ringClick)
      spawnParticles(e.clientX, e.clientY, 10)
      window.clearTimeout(clickTimer)
      clickTimer = window.setTimeout(() => ring.classList.remove(styles.ringClick), 320)
    }

    // Delegate hover so lazy-loaded controls work without observing DOM changes.
    const onOver = (event: PointerEvent) => {
      const target = event.target
      setHover(target instanceof Element && !!target.closest('a, button, [role="button"], input, label, select'))
    }

    window.addEventListener('pointerover', onOver)
    window.addEventListener('pointermove', onMove as EventListener, { passive: true })
    window.addEventListener('click', onClick as EventListener)
    window.addEventListener('pointerout',leave)
    window.addEventListener('blur',hide)

    return () => {
      hide()
      window.clearTimeout(clickTimer)
      pool.forEach(p=>p.remove())
      window.removeEventListener('pointerout',leave)
      window.removeEventListener('blur',hide)
      window.removeEventListener('pointermove', onMove as EventListener)
      window.removeEventListener('click', onClick as EventListener)
      window.removeEventListener('pointerover', onOver)
    }
  }, [])

  return (
    <div ref={containerRef} hidden className={styles.container} aria-hidden="true">
      {/* Ambient glow */}
      <div ref={glowRef} className={styles.glow} />

      {/* Targeting ring with crosshair ticks */}
      <div ref={ringRef} className={styles.ring}>
        <span className={styles.tickH} />
        <span className={styles.tickV} />
      </div>

      {/* Inner dot */}
      <div ref={dotRef} className={styles.dot} />
    </div>
  )
}
