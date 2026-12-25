"use client";
import { useState, useEffect, useRef, type MouseEvent } from 'react'
import Image from 'next/image'
import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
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
  const burger = useRef<HTMLButtonElement>(null)
  const settling = useRef<number | null>(null)
  const syncSection = useRef<() => void>(()=>{})

  // Let native fragment scrolling run without selecting intermediate tabs.
  function settleAfter(ms:number) {
    if (settling.current !== null) window.clearTimeout(settling.current)
    settling.current = window.setTimeout(()=>{
      settling.current = null
      syncSection.current()
    },ms)
  }

  function navigate(event:MouseEvent<HTMLAnchorElement>,index:number) {
    if(event.button!==0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    setOpen(false)
    setHover(null)
    setCurrent(index)
    settleAfter(450)
  }

  const selected = hover ?? current
  const next = (current + 1) % links.length

  useEffect(()=>{
    let frame=0
    function update(){
      frame=0
      if(settling.current!==null) return
      let index=0
      links.forEach(({href},i)=>{
        const element=document.getElementById(href.slice(1))
        if(element && element.getBoundingClientRect().top<=Math.max(106,innerHeight*.28)) index=i
      })
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-2) index=links.length-1
      setCurrent(index)
    }
    syncSection.current=update
    function scroll(){
      if(settling.current!==null) {
        settleAfter(180)
        return
      }
      if(!frame) frame=requestAnimationFrame(update)
    }
    function interrupt(){
      if(settling.current!==null) {
        window.clearTimeout(settling.current)
        settling.current=null
        scroll()
      }
    }
    window.addEventListener('wheel',interrupt,{passive:true})
    window.addEventListener('touchmove',interrupt,{passive:true})
    window.addEventListener('keydown',interrupt)
    function resize(){ if(innerWidth>960) setOpen(false); scroll() }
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
  },[])

  return (
    <header className={styles.header} onKeyDown={e=>{if(open && e.key==='Escape'){setOpen(false);burger.current?.focus()}}}>
      <div className={styles.nav}>
        <a href="#home" className={styles.brand} onClick={e=>navigate(e,0)}>
          <span className={styles.avatar}><Image src="/profile.jpg" alt="" width={38} height={38} /></span>
          <span>Arunod<small>@root</small></span>
        </a>
        <nav className={styles.menu} id="primary-menu" aria-label="Primary navigation"
          onPointerLeave={()=>setHover(null)} onBlur={()=>setHover(null)}>
          <m.span className={styles.light} aria-hidden="true" initial={false}
            animate={{x:selected*100+'%'}} transition={reduced?{duration:0}:{type:'tween',duration:.46,ease:[.22,1,.36,1]}} />
          {links.map((l,i)=>(
            <a key={l.href} href={l.href} aria-current={i===current?'page':undefined}
              className={styles.link} data-selected={selected===i}
              onPointerEnter={e=>{if(e.pointerType==='mouse' && settling.current===null)setHover(i)}}
              onFocus={e=>{if(e.currentTarget.matches(':focus-visible')) setHover(i)}} onClick={e=>navigate(e,i)}>
              <m.span initial={false} animate={{scale:reduced?1:hover===i?1.38:Math.abs((hover??-10)-i)===1?1.12:1,y:reduced?0:hover===i?-4:0}}
                transition={{type:'spring',stiffness:420,damping:19}}><Icon index={i}/></m.span>
              {l.label}
            </a>
          ))}
        </nav>
        <a className={styles.next} href={links[next].href} onClick={e=>navigate(e,next)} aria-label={'Go to '+links[next].label}>
          <span key={current}>0{current+1}<small> / 07</small></span>
          <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor">
            <circle cx="20" cy="20" r="17" opacity=".18"/>
            <circle className={styles.progress} cx="20" cy="20" r="17" strokeWidth="2" transform="rotate(-90 20 20)" pathLength="7" strokeDasharray="7" strokeDashoffset={6-current}/>
            <path d={next===0?'M20 27V13m-6 6 6-6 6 6':'M20 13v14m-6-6 6 6 6-6'} strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </a>
        <button ref={burger} type="button" className={styles.burger} aria-controls="mobile-menu" aria-expanded={open} aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>
          <span key={current}>{links[current].label}</span><i aria-hidden="true"/>
        </button>
      </div>
      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            className={styles.mobile}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
          >
            {links.map((l, i) => (
              <m.a
                key={l.href}
                href={l.href}
                className={styles.mobileLink}
                aria-current={current===i?'page':undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduced ? 0 : i * 0.05, duration: reduced ? 0 : .25 }}
                onClick={e=>navigate(e,i)}
              >
                <Icon index={i}/>
                {l.label}
              </m.a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
