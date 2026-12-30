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
    const observer=new IntersectionObserver(([entry])=>setShown(entry.intersectionRatio>=.15),{threshold:.15})
    observer.observe(footer.current!)
    return ()=>observer.disconnect()
  },[])
  return (
    <footer id="footer" ref={footer} data-visible={shown} className={styles.footer}>
      <div className={styles.sky} aria-hidden="true">
        <svg width="100%" height="100%">
          {Array.from({length:135},(_,i)=><circle key={i}
            cx={((i*137.51)%100)+'%'} cy={((i*i*1.63+i*18.31)%93)+'%'}
            r={i%9===0?1.5:.8} fill={i%3?'#cefff3':'#5ce7ff'} opacity={.2+(i%5)*.14}/>)}
        </svg>
        <i/><i/><i/>
      </div>
      <svg className={styles.horizon} aria-hidden="true" viewBox="0 0 1440 280" preserveAspectRatio="none">
        <defs>
          <linearGradient id="earth" x2="0" y2="1">
            <stop stopColor="#07584e"/><stop offset=".22" stopColor="#032525"/><stop offset="1" stopColor="#020e10"/>
          </linearGradient>
          <linearGradient id="sunrise">
            <stop stopColor="#00a8a8"/><stop offset=".4" stopColor="#53ffb7"/>
            <stop offset=".5" stopColor="#fff"/><stop offset=".6" stopColor="#63ffe7"/><stop offset="1" stopColor="#1292eb"/>
          </linearGradient>
          <clipPath id="planet"><path d="M0 180Q720 -90 1440 180V280H0Z"/></clipPath>
        </defs>
        <g clipPath="url(#planet)">
          <rect y="45" width="1440" height="235" fill="url(#earth)"/>
          <g stroke="#65ffdb" strokeOpacity=".21" fill="none" strokeDasharray="2 5">
            {Array.from({length:41},(_,i)=><path key={i} d={`M${i*36} 42l${(i-20)*18} 240`}/>)}
            {[5,14,28,50,80,122,178].map(y=><path key={y} transform={`translate(0 ${y})`} d="M0 180Q720 -90 1440 180"/>)}
          </g>
        </g>
        <g fill="none" stroke="url(#sunrise)">
          <path className={styles.rim} d="M0 180Q720 -90 1440 180" strokeWidth="10"/>
          <path d="M0 180Q720 -90 1440 180" strokeWidth="2"/>
          {[0,1].map(i=><g key={i} transform={i?'translate(1440 0) scale(-1 1)':undefined}>
            <path d="M0 126Q335 24 624 45" opacity=".32"/>
            <path className={styles.tracer} pathLength="1" d="M0 126Q335 24 624 45" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
        </g>
      </svg>
      <div className={styles.flare} aria-hidden="true"/>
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
            <a href="https://github.com/arunodmanoharaofficial" target="_blank" rel="noopener noreferrer">GitHub <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M4 3H13V12" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg></a>
            <a href="https://www.linkedin.com/in/arunod-manohara-7613b6230/" target="_blank" rel="noopener noreferrer">LinkedIn <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M4 3H13V12" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg></a>
            <a href="mailto:contact@arunod.us">Email <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M4 3H13V12" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg></a>
          </nav>
          <a className={styles.top} href="#home">Back to top <span aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
              <path d="M8 16V10Q8 5 12 2Q16 5 16 10V16ZM8 11L4 15V19L8 16M16 11L20 15V19L16 16M10 19L12 22L14 19"/>
              <circle cx="12" cy="10" r="1.6"/>
            </svg>
          </span></a>
        </div>
      </div>
    </footer>
  )
}
