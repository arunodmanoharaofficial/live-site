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
    // The next link changes href during this click. Resolve its original target first.
    if(event.currentTarget.classList.contains(styles.next)){
      event.preventDefault()
      window.location.hash = links[index].href
    }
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
      // Suspense can leave hidden sections at a zero rectangle during hydration.
      if(scrollY<=1){
        setCurrent(0)
        return
      }
      let index=0
      links.forEach(({href},i)=>{
        const element=document.getElementById(href.slice(1))
        const rect=element?.getBoundingClientRect()
        if(rect && rect.height>0 && rect.top<=Math.max(106,innerHeight*.28)) index=i
      })
      if(scrollY>0 && scrollY+innerHeight>=document.documentElement.scrollHeight-2) index=links.length-1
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
    const main=document.getElementById('main')
    const observer=new ResizeObserver(()=>{if(settling.current===null) scroll()})
    if(main) observer.observe(main)
    update()
    window.addEventListener('scroll',scroll,{passive:true})
    window.addEventListener('resize',resize)
    return ()=>{
      observer.disconnect()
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
        <a href="#home" className={styles.brand} aria-label="Arunod Manohara – Home" onClick={e=>navigate(e,0)}>
          <span className={styles.avatar}><Image src="/profile.jpg" alt="" width={44} height={44} /></span>
          <span>Arunod<small>Manohara</small></span>
        </a>
        <nav className={styles.menu} id="primary-menu" aria-label="Primary navigation"
          onPointerLeave={()=>setHover(null)} onBlur={()=>setHover(null)}>
          <m.div className={styles.light} aria-hidden="true" initial={false}
            animate={{x:selected*100+'%'}}
            transition={reduced?{duration:0}:{type:'spring',stiffness:240,damping:30,mass:.86}}>
            <svg className={styles.tide} viewBox="-50 0 100 82" preserveAspectRatio="none">
              <defs>
                <linearGradient id="dock-edge">
                  <stop stopColor="#255047"/><stop offset=".5" stopColor="#4effc2"/><stop offset="1" stopColor="#255047"/>
                </linearGradient>
              </defs>
              <path fill="#051b16" stroke="#255047" d="M-800 18H-48 C-24 18 -32 52 0 52 S24 18 48 18H800V82H-800Z"/>
              <path d="M-48 18 C-24 18 -32 52 0 52 S24 18 48 18" fill="none" stroke="url(#dock-edge)" />
              <path className={styles.spark} pathLength="100" d="M-48 18 C-24 18 -32 52 0 52 S24 18 48 18" fill="none" stroke="#d3fff4" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className={styles.orb}><span key={selected}><Icon index={selected}/></span></span>
          </m.div>
          {links.map((l,i)=>(
            <a key={l.href} href={l.href} aria-current={i===current?'page':undefined}
              className={styles.link} data-selected={selected===i}
              onPointerEnter={e=>{if(e.pointerType==='mouse' && settling.current===null)setHover(i)}}
              onFocus={e=>{if(e.currentTarget.matches(':focus-visible')) setHover(i)}} onClick={e=>navigate(e,i)}>
              <span className={styles.glyph}><Icon index={i}/></span>
              {l.label}
            </a>
          ))}
        </nav>
        <a className={styles.next} href={links[next].href} onClick={e=>navigate(e,next)} aria-label={'Go to '+links[next].label}>
          <span className={styles.destination}>
            <small>{next===0?'Back to':'Next'}</small>
            <strong key={current}>{links[next].label}</strong>
          </span>
          <span className={styles.arrow} data-up={next===0} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v17m-7-7 7 7 7-7"/>
            </svg>
          </span>
          <span className={styles.progress} aria-hidden="true">
            {links.map((link,i)=><i key={link.href} data-filled={i<=current}/>)}
          </span>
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
                initial={{ opacity: 0, x: i%2 ? 14 : -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduced ? 0 : Math.floor(i/2) * 0.055, duration: reduced ? 0 : .25 }}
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
