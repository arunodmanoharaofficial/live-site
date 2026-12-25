"use client"
import { useEffect, useRef, useState } from 'react'
import styles from './Footer.module.css'

const strokes = [
  'M16 139 C48 142 101 10 125 17 C145 22 92 170 130 147 L154 124',
  'M18 112 Q68 91 160 84',
  'M141 137 Q167 111 173 86 C178 65 150 89 176 93 L199 87 C179 115 170 161 218 111 L243 82 C214 135 224 156 265 107 L286 81 C253 144 280 146 319 89 L298 133 C319 109 361 56 349 94 C329 149 353 140 385 101 C403 70 427 79 410 109 C390 145 364 136 382 99 C393 75 410 77 410 90 Q421 104 447 88 C431 76 406 130 427 131 Q451 134 479 65 C509 -4 522 8 487 65 C457 114 434 171 532 95',
  'M89 179 Q218 145 516 145 Q340 156 277 178'
]

export default function Footer() {
  const footer = useRef<HTMLElement>(null)
  const [shown,setShown] = useState(false)
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setShown(entry.isIntersecting),{threshold:.15})
    observer.observe(footer.current!)
    return ()=>observer.disconnect()
  },[])
  return (
    <footer id="footer" ref={footer} data-visible={shown} className={styles.footer}>
      <svg className={styles.waves} viewBox="0 0 1440 280" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="tide">
            <stop stopColor="#29ffa9"/><stop offset=".42" stopColor="#23efc2" stopOpacity=".04"/>
            <stop offset=".58" stopColor="#15efea" stopOpacity=".04"/><stop offset="1" stopColor="#30dcff"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#tide)">
          {Array.from({length:23},(_,i)=><path key={i} d={`M-60 ${60+i*8} C180 ${340-i*15} 310 ${-60+i*13} 720 165 S1180 ${-80+i*18} 1500 ${180-i*5}`} />)}
        </g>
      </svg>
      <div className="container">
        <div className={styles.identity}>
          <svg className={styles.signature} viewBox="0 0 550 200" role="img" aria-label="Arunod">
            <defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x2="540" y2="90">
              <stop stopColor="#caffdf"/><stop offset=".45" stopColor="#2bffb1"/><stop offset="1" stopColor="#30dfff"/>
            </linearGradient></defs>
            <g stroke="url(#ink)" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
              {strokes.map((d,i)=><path d={d} key={i} pathLength="1"/>)}
            </g>
          </svg>
          <p>Founder of <strong>GODSOFDATA</strong> Dev Team</p>
        </div>
        <div className={styles.row}>
          <span>© {new Date().getFullYear()} Arunod Manohara</span>
          <nav aria-label="Footer links">
            <a href="https://github.com/arunodmanoharaofficial" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/arunod-manohara-7613b6230/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="mailto:contact@arunod.us">Email ↗</a>
          </nav>
          <a className={styles.top} href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}
