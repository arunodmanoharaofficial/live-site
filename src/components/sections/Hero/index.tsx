'use client'
import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import type { CSSProperties } from 'react'
import s from './Hero.module.css'

const role = 'Web Developer & Cybersecurity Student'

// Reserve every glyph's space before the first frame, including on wrapped lines.
function Role() {
  return (
    <p className={s.role}>
      <span className={s.accessible}>{role}</span>
      <span aria-hidden="true">
        {Array.from(role, (letter, i) => (
          <span
            key={i}
            className={letter === '&' ? s.accent : undefined}
            style={{ '--index': i } as CSSProperties}
          >{letter}</span>
        ))}
      </span>
    </p>
  )
}

function Portrait() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = root.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const select = (name: string) => el.querySelectorAll<HTMLElement>('[data-' + name + ']')
    const animations: ReturnType<typeof animate>[] = []
    let visible = true
    const sync = () => {
      for (const animation of animations) {
        if (!visible || document.hidden) animation.pause()
        else if (!animation.completed) animation.resume()
      }
    }
    const setup = () => {
      animations.splice(0).reverse().forEach(a => a.revert())
      if (motion.matches) return
      animations.push(animate(select('slice'), {
        y: (_,i) => [i%2 ? '46%' : '-46%', '0%'], opacity:[0,1],
        delay:stagger(85,{from:'center'}), duration:1150, ease:'outExpo'
      }))
      animations.push(animate(select('beam'), {y:['0%','100%'],duration:3000,alternate:true,loop:true,ease:'inOutSine'}))
      sync()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(el)
    const move = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== 'mouse') return
      const box = el.getBoundingClientRect()
      el.style.setProperty('--rx', (0.5-(event.clientY-box.top)/box.height)*18+'deg')
      el.style.setProperty('--ry', ((event.clientX-box.left)/box.width-0.5)*22+'deg')
    }
    const reset = () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry') }
    el.addEventListener('pointermove',move)
    el.addEventListener('pointerleave',reset)
    motion.addEventListener('change',setup)
    document.addEventListener('visibilitychange',sync)
    setup()
    return () => {
      observer.disconnect()
      el.removeEventListener('pointermove',move)
      el.removeEventListener('pointerleave',reset)
      motion.removeEventListener('change',setup)
      document.removeEventListener('visibilitychange',sync)
      animations.reverse().forEach(a=>a.revert())
    }
  },[])

  return <div className={s.art} ref={root} role="img" aria-label="Illustrated portrait of Arunod Manohara">
    <div className={s.tilt}>
      <div className={s.prism}>
        {Array.from({length:9},(_,i)=><div data-slice="" key={i} className={s.slice}
          style={{'--i':i,'--cut': Math.abs(i-4)*4+'%'} as CSSProperties}/>)}
        <div data-beam="" className={s.beam}/>
      </div>
    </div>
  </div>
}

export default function Hero(){
  return <section className={s.hero} id="home">
    <div className={s.stage}>
      <div className={s.copy}>
        <p className={s.kicker}>Founder / GODSOFDATA</p>
        <h1><span>Arunod</span>{' '}<span>Manohara.</span></h1>
        <Role/>
        <div className={s.links}>
          <a href="#projects">View projects ↗</a>
          <a href="#contact">Get in touch</a>
          <a href="https://arunod.us/resume.pdf" target="_blank" rel="noopener noreferrer">CV ↗</a>
        </div>
      </div>
      <Portrait/>
    </div>
  </section>
}
