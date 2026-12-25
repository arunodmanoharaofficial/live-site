"use client";
import { useState, useEffect, useRef } from 'react'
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

export default function Navbar() {
  const reduced = useReducedMotion()
  const bar = useRef<HTMLDivElement>(null)
  const [route, setRoute] = useState('')
  const [preview, setPreview] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  const target = preview || active
  useEffect(() => {
    const root = bar.current!
    const avatar = root.querySelector('img')!
    const menu = root.querySelector('nav')!
    const brand = root.querySelector('a')!
    function measure() {
      const rect = root.getBoundingClientRect()
      const start = avatar.getBoundingClientRect()
      const mobile = !menu.offsetWidth
      const end = (mobile ? root.querySelector('button') : menu.querySelector('a[href="#'+target+'"]'))?.getBoundingClientRect()
      if (!end) return
      const x = start.left - rect.left + start.width/2
      const y = rect.height - 5
      const stop = end.left - rect.left + end.width/2
      const gap = brand.getBoundingClientRect().right - rect.left + 12
      const peak = mobile ? gap+8 : gap+Math.max(0,(menu.getBoundingClientRect().left-rect.left-gap-65)*.36)
      const pulse = peak+60 < (mobile ? stop-110 : stop) ? ' H'+peak+' l6 -6 6 6 6 -17 6 14 6 -29 7 32 6 -11 6 11 h8' : ''
      setRoute('M'+x+' '+(start.bottom-rect.top)+' Q'+x+' '+y+' '+(x+10)+' '+y+pulse+' H'+stop+' V'+(end.bottom-rect.top))
    }
    const observer = new ResizeObserver(measure)
    ;[root,brand,menu].forEach(el=>observer.observe(el))
    measure()
    return () => observer.disconnect()
  }, [target])

  useEffect(() => {
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        const sections = document.querySelectorAll('section[id]')
        let cur = 'home'
        const y = Math.max(110,window.innerHeight*.28)
        sections.forEach(s => { if (s.getBoundingClientRect().top <= y) cur = s.id })
        if(window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-2) cur='contact'
        setActive(cur)
        ticking = false
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <m.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      initial={reduced ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.nav} ref={bar}>
        {route && <svg key={target + route} className={styles.trace} aria-hidden="true">
          <path d={route} className={styles.wire}/>
          <path d={route} className={styles.packet} pathLength="100"/>
          <path d={route} className={styles.core} pathLength="100"/>
        </svg>}
        {/* Brand */}
        <a href="#home" className={styles.brand}>
          <div className={styles.brandAvatar}>
            <Image src="/profile.jpg" alt="Arunod Manohara" width={34} height={34} />
          </div>
          <span className={styles.brandText}>
            <span className={styles.brandName}>Arunod</span>
            <span className={styles.brandTag}>@root</span>
          </span>
        </a>

        <span className={styles.current} key={target} aria-hidden="true">/{target}</span>
        {/* Desktop nav */}
        <nav id="primary-menu" className={styles.menu} aria-label="Primary navigation" onMouseLeave={()=>setPreview('')} onBlur={()=>setPreview('')}>
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={()=>setPreview(l.href.slice(1))}
              onFocus={()=>setPreview(l.href.slice(1))}
              onClick={()=>setPreview('')}
              className={`${styles.link} ${active === l.href.slice(1) ? styles.active : ''}`}
              aria-current={active === l.href.slice(1) ? 'page' : undefined}
            >
              {target === l.href.slice(1) && <svg aria-hidden="true" className={styles.frame}>
                <rect width="100%" height="100%" rx="7" pathLength="100"/>
              </svg>}
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          type="button"
        >
          <span /><span /><span />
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
                aria-current={active===l.href.slice(1)?'page':undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduced ? 0 : i * 0.05, duration: reduced ? 0 : .25 }}
                onClick={() => setOpen(false)}
              >
                <span className={styles.mobileIdx}>{String(i + 1).padStart(2,'0')}.</span>
                {l.label}
              </m.a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </m.header>
  )
}
