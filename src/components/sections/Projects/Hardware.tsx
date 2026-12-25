"use client"
import { useEffect, useRef, useState } from 'react'
import styles from './Hardware.module.css'

const parts = [
  ['SAM-M10Q', 'The GNSS receiver and its built-in antenna track position and speed.'],
  ['ESP32-C3-MINI-1-NX4', 'The controller reads the location data and sends updates over Wi-Fi.'],
  ['Power & carrier PCB', 'The board brings together USB-C, a 3.3 V regulator, capacitors and the module connections.']
]

export default function Hardware() {
  const ref = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [ready,setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    const host = ref.current!
    const video = player.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px)')
    let target = 0
    let seekingFromScroll = false
    let frame = 0
    function seek() {
      if (!seekingFromScroll || !video.paused || video.seeking || !video.readyState) return
      if (Math.abs(video.currentTime - target) >= 1/60) video.currentTime = target
    }
    function update() {
      frame = 0
      if (reduced.matches || !video.paused) return
      const rect = host.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)))
      seekingFromScroll = true
      target = Math.round(progress * 90) / 30
      setStep(Math.min(2, Math.floor(progress * 3)))
      seek()
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function sync() {
      setManual(reduced.matches)
      if (reduced.matches) { seekingFromScroll = true; target = 3; seek() }
      else update()
    }
    function playback() { seekingFromScroll = false }
    const controller = new AbortController()
    let url = ''
    // A local object URL allows frame seeking even without HTTP range support.
    fetch('/tracker-assembly.mp4', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Video unavailable')
        return response.blob()
      })
      .then(blob => {
        if (controller.signal.aborted) return
        url = URL.createObjectURL(blob)
        video.src = url
      })
      .catch(() => { if (!controller.signal.aborted) video.src = '/tracker-assembly.mp4' })
    sync()
    video.addEventListener('play', playback)
    video.addEventListener('loadeddata', sync)
    video.addEventListener('seeked', seek)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll)
    reduced.addEventListener('change', sync)
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
      cancelAnimationFrame(frame)
      video.removeEventListener('play', playback)
      video.removeEventListener('loadeddata', sync)
      video.removeEventListener('seeked', seek)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
      reduced.removeEventListener('change', sync)
    }
  }, [])

  function select(i:number) {
    player.current?.pause()
    setStep(i)
    if (manual) return
    const host = ref.current!
    window.scrollTo({top:scrollY + host.getBoundingClientRect().top + [.29,.56,.97][i]*(host.offsetHeight-innerHeight), behavior:'smooth'})
  }

  return <div className={styles.track} ref={ref} id="hardware">
    <div className={`container ${styles.sticky}`}>
      <div className={styles.title}>
        <span className="section-label">TrackerOS / Hardware concept</span>
        <h3 className="section-heading">Inside the <span className="hl">tracker</span></h3>
      </div>
      <div className={styles.drawing}>
        <video ref={player} className={styles.art} width="864" height="648" muted playsInline loop preload="auto"
          aria-label="3D assembly of the TrackerOS concept board" poster="/tracker-board.jpg" onLoadedData={() => setReady(true)}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onTimeUpdate={e => { if (!e.currentTarget.paused) setStep(Math.max(0,Math.min(2,Math.floor(3-Math.abs(3-e.currentTarget.currentTime))))) }}
          onError={() => setFailed(true)} />
        <div className={styles.tools}>
          <small>3D concept · 6s</small>
          {failed ? <a href="/tracker-assembly.mp4">Open MP4 ↗</a> :
          <button type="button" disabled={!ready} onClick={()=>{
            const video=player.current!
            if (video.paused) video.play().catch(()=>setFailed(true))
            else video.pause()
          }}>{!ready ? 'Loading…' : playing ? 'Ⅱ Pause video' : '▶ Play video'}</button>}
        </div>
      </div>
      <div className={styles.parts}>
        {parts.map(([name,body],i)=><button key={name} type="button" aria-pressed={step===i} onClick={()=>select(i)}>
          <strong>0{i+1} / {name}</strong><span>{body}</span>
        </button>)}
        <small className={styles.hint}>↓ Scroll to separate the parts</small>
      </div>
    </div>
  </div>
}
