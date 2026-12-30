"use client";
import { useState, useEffect, useRef, type MouseEvent } from 'react'
import Image from 'next/image'
import { m, useReducedMotion, useSpring, useMotionValueEvent } from 'framer-motion'
import styles from './Navbar.module.css'

const links = [
  { href: '#home',     label: 'Home' },
  { href: '#about',    label: 'About' },
  { href: '#stack',    label: 'Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#playlist', label: 'Playlist' },
  { href: '#social',   label: 'Social' },
  { href: '#contact',  label: 'Contact' },
]

const paths = [
  'M3 10 12 3l9 7v10H15v-6H9v6H3Z',
  'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  'M2 7l10-5 10 5-10 5Z M2 12l10 5 10-5M2 17l10 5 10-5',
  'M3 19V5h7l3 3h8v11Z M7 12l2 2-2 2m5 0h4',
  'M9 17V5l12-2v12M9 17a3.5 3 0 1 1-7 0 3.5 3 0 0 1 7 0ZM21 15a3.5 3 0 1 1-7 0 3.5 3 0 0 1 7 0Z',
  'M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm13-7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM21 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8 11l7-5M8 13l7 5',
  'M2 6h20v13H2ZM2 6l10 8L22 6'
]

function Icon({index}:{index:number}) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[index]}/></svg>
}

export default function Navbar() {
  const reduced = useReducedMotion()
  const [open,setOpen] = useState(false)
  const [current,setCurrent] = useState(0)
  const [hover,setHover] = useState<number|null>(null)
  const panel = useRef<HTMLDialogElement>(null)
  const destination = useRef<string | null>(null)
  const settling = useRef<number | null>(null)
  const syncSection = useRef<() => void>(()=>{})

  // Let native fragment scrolling run without selecting intermediate tabs.
  function settleAfter(ms:number) {
    if (settling.current !== null) window.clearTimeout(settling.current)
    settling.current = window.setTimeout(()=>{
      settling.current = null
      // Sections above the target can resize as they first enter view.
      const target = destination.current && document.querySelector(destination.current)
      destination.current = null
      if(target && target.getBoundingClientRect().top > Math.max(106,innerHeight*.28)){
        target.scrollIntoView({behavior:'instant',block:'start'})
      }
      syncSection.current()
    },ms)
  }

  function navigate(event:MouseEvent<HTMLAnchorElement>,index:number) {
    if(event.button!==0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    panel.current?.close()
    setHover(null)
    setCurrent(index)
    destination.current = links[index].href
    settleAfter(450)
  }

  const selected = hover ?? current
  const drum = useRef<HTMLSpanElement>(null)
  const waves = useRef<HTMLDivElement>(null)
  const position = useSpring(0,{stiffness:180,damping:25,mass:.85})

  const travel = useSpring(0,{stiffness:160,damping:24})
  useMotionValueEvent(position,'change',value=>{
    if(!drum.current) return
    drum.current.style.transform = `rotateX(${value*360/links.length}deg)`
  })
  useMotionValueEvent(travel,'change',value=>{
    if(!waves.current) return
    // The two ribbons are drawn once and reflected across the drum.
    waves.current.querySelectorAll<SVGPathElement>('path').forEach((path,i)=>{
      const phase = value * .026 + i * .48
      let d = ''
      for(let x=0;x<=240;x+=3){
        const envelope = Math.sin(x*Math.PI/240)
        const y = 30 + envelope * (16*Math.sin(x*.045-phase)+8*Math.cos(x*.076+phase*.65))
        d += (x?'L':'M')+x+' '+y.toFixed(1)
      }
      path.setAttribute('d',d)
    })
  })
  const next = (current + 1) % links.length

  useEffect(()=>{
    let frame=0
    function update(){
      frame=0
      if(!reduced) travel.set(scrollY)
      const threshold = Math.max(106,innerHeight*.28)
      const tops = links.map(({href})=>document.querySelector(href)?.getBoundingClientRect().top ?? Infinity)
      let index=0
      tops.forEach((top,i)=>{if(top<=threshold) index=i})
      if(scrollY>0 && scrollY+innerHeight>=document.documentElement.scrollHeight-2) index=links.length-1
      // Roll through the boundary, leaving a readable resting angle at each anchor.
      const stop = index===links.length-1 ? 1 : tops[index+1]
      const distance = Math.max(1,stop-tops[index])
      const progress = index===links.length-1 ? 0 : Math.min(1,Math.max(0,-tops[index]/distance))
      const pivot = Math.max(.2,Math.min(.8,1-threshold/distance))
      const offset = progress<pivot ? .5*(progress/pivot)**3 : 1-.5*((1-progress)/(1-pivot))**3
      if(reduced) position.jump(index)
      else position.set(index+offset)
      if(settling.current===null) setCurrent(index)
    }
    syncSection.current=update
    function scroll(){
      if(settling.current!==null) {
        settleAfter(180)
      }
      if(!frame) frame=requestAnimationFrame(update)
    }
    function interrupt(){
      destination.current=null
      if(settling.current!==null) {
        window.clearTimeout(settling.current)
        settling.current=null
        scroll()
      }
    }
    window.addEventListener('wheel',interrupt,{passive:true})
    window.addEventListener('touchmove',interrupt,{passive:true})
    window.addEventListener('keydown',interrupt)
    function resize(){ scroll() }
    update()
    window.addEventListener('scroll',scroll,{passive:true})
    window.addEventListener('resize',resize)
    return ()=>{
      cancelAnimationFrame(frame)
      if(settling.current!==null) window.clearTimeout(settling.current)
      settling.current=null
      window.removeEventListener('wheel',interrupt)
      window.removeEventListener('touchmove',interrupt)
      window.removeEventListener('keydown',interrupt)
      window.removeEventListener('scroll',scroll)
      window.removeEventListener('resize',resize)
    }
  },[position,reduced,travel])

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#home" onClick={e=>navigate(e,0)}>
          <Image src="/profile.jpg" alt="Home" width={36} height={36}/>Arunod
        </a>
        <div className={styles.waves} ref={waves} aria-hidden="true">
          <svg viewBox="0 0 240 60" preserveAspectRatio="none">
            <g id="nav-ribbons" fill="none" stroke="currentColor">
              {[0,1,2,3,4].map(i=><path key={i} opacity={1-i*.18} d={`M0 30Q60 ${-10+i*14} 120 30T240 30`}/>)}
            </g>
          </svg>
          <svg viewBox="0 0 240 60" preserveAspectRatio="none"><use href="#nav-ribbons"/></svg>
        </div>
        <a className={styles.step} href={links[next].href} aria-label={links[current].label+'. Go to '+links[next].label} onClick={e=>navigate(e,next)}>
          <span className={styles.drum} ref={drum} aria-hidden="true">
            {links.map((link,i)=><span key={link.href} style={{transform:`rotateX(${-i*360/links.length}deg) translateZ(var(--radius))`}}>
              <small>0{i+1}</small>{link.label}
            </span>)}
          </span>
        </a>
        <button className={styles.toggle} aria-expanded={open} aria-controls="compass" aria-haspopup="dialog"
          onClick={()=>{setHover(null);panel.current?.showModal();setOpen(true)}}>
          Menu <i aria-hidden="true"/>
        </button>
      </div>
      <dialog ref={panel} id="compass" aria-label="Site navigation" className={styles.panel} onClose={()=>setOpen(false)}>
        <div className={styles.frame}>
          <div className={styles.top}>
            <span>AM &nbsp; / &nbsp; INDEX</span>
            <button className={styles.toggle} onClick={()=>panel.current?.close()}>Close <b aria-hidden="true">×</b></button>
          </div>
          <div className={styles.body}>
            <nav aria-label="Primary navigation" onPointerLeave={()=>setHover(null)} onBlur={()=>setHover(null)}>
              {links.map((l,i)=>(
                <a key={l.href} href={l.href} className={styles.link} aria-current={current===i?'location':undefined}
                  data-selected={selected===i} style={{animationDelay:i*42+'ms'}}
                  onPointerEnter={()=>setHover(i)} onFocus={()=>setHover(i)} onClick={e=>navigate(e,i)}>
                  <small>0{i+1}</small>{l.label}<span aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none"><path d="M4 20L20 4M5 4H20V19"/></svg></span>
                </a>
              ))}
            </nav>
            <div className={styles.dial} aria-hidden="true">
              <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor">
                <circle r="172" opacity=".27"/><circle r="120" strokeDasharray="2 5" opacity=".5"/>
                <circle r="94" opacity=".25"/>
                {Array.from({length:140},(_,i)=><path key={i} transform={'rotate('+i*360/140+')'}
                  d={i%20===0?'M0 -184V-152':i%5===0?'M0 -169V-155':'M0 -166V-161'} opacity={i%20===0?1:.45}/>)}
                <m.g animate={{rotate:selected*360/7}} initial={false} transition={reduced?{duration:0}:{type:'spring',stiffness:90,damping:16}}>
                  <circle r="184" stroke="none"/>
                  <path d="M-7 -99L0 -150L7 -99L0 -106Z" fill="#76ffcd"/>
                  <path d="M0 99V153" strokeDasharray="3 4"/>
                  <circle cy="-172" r="6" fill="#b3ffdf" className={styles.beacon}/>
                  <path d="M-61 -161A172 172 0 0 1 61 -161" strokeWidth="2"/>
                </m.g>
              </svg>
              <div key={selected}><Icon index={selected}/>0{selected+1}</div>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  )
}
