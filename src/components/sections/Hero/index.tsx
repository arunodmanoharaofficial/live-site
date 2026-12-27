'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import type { CSSProperties } from 'react'
import Image from 'next/image'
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

const styles = ['Orbit', 'Prism', 'Studio'] as const
type Style = typeof styles[number]

function Portrait({ mode }: { mode: Style }) {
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
      if (mode === 'Orbit') {
        select('ring').forEach((ring, i) => {
          animations.push(animate(ring, { rotate: i === 1 ? -360 : 360, duration: [22000, 13000, 32000][i], ease: 'linear', loop: true }))
        })
        animations.push(animate(select('core'), {scale: [.74,1], opacity:[0,1], duration:1100, ease:'outExpo'}))
      } else if (mode === 'Prism') {
        animations.push(animate(select('slice'), {
          y: (_,i) => [i%2 ? '46%' : '-46%', '0%'], opacity:[0,1],
          delay:stagger(85,{from:'center'}), duration:1150, ease:'outExpo'
        }))
        animations.push(animate(select('beam'), {y:['0%','100%'],duration:3000,alternate:true,loop:true,ease:'inOutSine'}))
      } else {
        animations.push(animate(select('card'), {
          rotate: (_,i) => [0, [-14,10,-3][i]], y:[55,0], scale:[.8,1], opacity:[0,1],
          delay:stagger(160), duration:1100, ease:'outBack'
        }))
        animations.push(animate(select('stamp'),{ scale:[2.1,1],opacity:[0,1],delay:1080,duration:400,ease:'outBack'}))
      }
      sync()
    }
    // Separate the three tracks as the portrait scrolls out of view.
    const spread = () => {
      if (!visible || mode !== "Orbit") return
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
      el.style.setProperty("--spread", String(progress))
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      spread()
      sync()
    })
    observer.observe(el)
    window.addEventListener('scroll',spread,{passive:true})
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
      window.removeEventListener('scroll',spread)
      el.removeEventListener('pointermove',move)
      el.removeEventListener('pointerleave',reset)
      motion.removeEventListener('change',setup)
      document.removeEventListener('visibilitychange',sync)
      animations.reverse().forEach(a=>a.revert())
    }
  },[mode])

  const photo = <Image src="/profile.jpg" priority width={420} height={420} alt=""/>
  return <div className={s.art} ref={root} role="img" aria-label="Illustrated portrait of Arunod Manohara">
    <div className={s.tilt}>
      {mode === 'Orbit' && <>
        <div data-core="" className={s.core}>{photo}</div>
        {[0,1,2].map(i=><div className={s.ring} data-ring="" key={i}>
          <svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
            <circle cx="200" cy="200" r="192" strokeWidth=".6" opacity=".42"/>
            <circle cx="200" cy="200" r="192" pathLength="360" strokeDasharray={['65 6 2 4 8 95','22 5 10 53','.35 2.65'][i]} strokeWidth={[3,4,9][i]}/>
            {i!==2 && <circle cx="392" cy="200" r="5" fill="currentColor"/>}
          </svg>
        </div>)}
        <div className={s.tag}>AM <i/> LK</div>
      </>}
      {mode === 'Prism' && <div className={s.prism}>
        {Array.from({length:9},(_,i)=><div data-slice="" key={i} className={s.slice}
          style={{'--i':i,'--cut': Math.abs(i-4)*4+'%'} as CSSProperties}/>)}
        <div data-beam="" className={s.beam}/>
      </div>}
      {mode === 'Studio' && <div className={s.deck}>
        <div data-card=""/><div data-card=""/>
        <div data-card="" className={s.print}>{photo}<div><b>AM</b><span>SRI LANKA</span></div></div>
        <div data-stamp="" className={s.stamp}>✳</div>
      </div>}
    </div>
  </div>
}

export default function Hero(){
  const [mode,setMode] = useState<Style>('Orbit')
  const [take,replay] = useState(0)
  useEffect(()=>{
    const read = () => {
      const value = new URLSearchParams(location.search).get('hero')
      setMode(styles.find(item=>item===value) ?? 'Orbit')
    }
    const frame = requestAnimationFrame(read)
    window.addEventListener('popstate',read)
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('popstate',read)}
  },[])
  function choose(item:Style){
    const url = new URL(location.href)
    url.searchParams.set('hero',item)
    history.replaceState(history.state,'',url)
    setMode(item)
    replay(n=>n+1)
  }
  return <section className={s.hero} id="home">
    <div className={s.stage} key={take}>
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
      <Portrait key={mode} mode={mode}/>
    </div>
    <div className={s.switcher} role="group" aria-label="Hero animation preview">
      {styles.map((item,i)=><button key={item} aria-pressed={mode===item} onClick={()=>choose(item)}>
        <small>0{i+1}</small> {item}</button>)}
      <button aria-label="Replay animation" onClick={()=>replay(n=>n+1)}>↻</button>
    </div>
  </section>
}
