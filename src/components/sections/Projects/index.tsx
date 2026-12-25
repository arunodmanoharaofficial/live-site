"use client"
import { useState } from 'react'
import Hardware from './Hardware'
import styles from './Projects.module.css'

const route = 'M55 263 H124 Q138 263 149 252 L222 179 Q233 168 248 168 H355 Q370 168 380 158 L449 89 Q460 78 475 78 H543'

export default function Projects() {
  const [paused, setPaused] = useState(false)
  return (
    <section id="projects" aria-labelledby="tracker-title">
      <div className={`container ${styles.wrap}`}>
        <div>
          <span className="section-label">03. Projects</span>
          <h2 id="tracker-title" className="section-heading">Tracker<span className="hl">OS</span></h2>
          <h3 className={styles.sub}>GPS tracking for highway buses</h3>
          <p className={styles.body}>I’m building TrackerOS so dispatchers can see where each bus is and how fast it’s moving. An ESP32-C3 reads GPS data and sends updates over the bus’s Wi-Fi to a shared fleet map.</p>
          <ul className={styles.tags}>
            {['ESP32-C3-MINI-1-NX4', 'SAM-M10Q', 'C++', 'Cloudflare Workers'].map(t => <li key={t}>{t}</li>)}
          </ul>
          <p className={styles.status}>Firmware coming to GitHub</p>
          <a href="#hardware" style={{display:'inline-block',color:'#86ffe0',marginTop:'1rem'}}>Explore hardware ↓</a>
        </div>
        <figure className={styles.panel} data-paused={paused}>
          <figcaption>Route demo <span>Simulated data</span></figcaption>
          <svg className={styles.map} viewBox="0 0 600 340" role="img" aria-label="Illustration of a bus travelling between two stops">
            <defs>
              <pattern id="streets" width="146" height="108" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
                <rect width="146" height="108" fill="#071e1c"/>
                <path d="M0 0H146V108H0Z M60 0V108 M0 54H146 M103 0V54 M20 54V108" stroke="#153531" strokeWidth="3" fill="none"/>
              </pattern>
              <linearGradient id="road"><stop stopColor="#00faa4"/><stop offset="1" stopColor="#23deff"/></linearGradient>
            </defs>
            <rect width="600" height="340" fill="url(#streets)"/>
            <path d="M0 0H199Q117 54 104 106T0 186Z M600 183Q483 194 461 262T345 340H600Z" fill="#092e33" stroke="#145057" strokeWidth="3"/>
            <g fill="none" strokeLinecap="round">
              <path d="M-5 230L275 170L404 -8 M100 -6L203 345 M-5 315L620 175 M296 -5L368 345" stroke="#264642" strokeWidth="7"/>
              <path d={route} stroke="#001410" strokeWidth="15"/>
              <path d={route} stroke="url(#road)" strokeWidth="6"/>
            </g>
            <g fill="#031715" strokeWidth="5">
              <circle cx="55" cy="263" r="10" stroke="#00faa4"/>
              <circle cx="543" cy="78" r="10" stroke="#23deff"/>
            </g>
            <g fill="#d4fff5" fontFamily="monospace" fontSize="17" fontWeight="bold">
              <text x="34" y="304">DEPOT</text><text x="567" y="47" textAnchor="end">TERMINAL</text>
            </g>
            <g className={styles.bus} style={{offsetPath: 'path("' + route + '")'}}>
              <circle r="43" fill="#00ffad21" stroke="#00ffad66"/>
              <circle r="27" fill="#44ffc1" stroke="#032c22" strokeWidth="3"/>
              <rect x="-12" y="-15" width="24" height="27" rx="5" fill="#03241b"/>
              <path d="M-8 -8H8V1H-8Z M-9 6H-5V9H-9Z M5 6H9V9H5Z" fill="#44ffc1"/>
              <path d="M-8 10V14 M8 10V14" stroke="#03241b" strokeWidth="4" strokeLinecap="round"/>
            </g>
          </svg>
          <div className={styles.bar}>
            <span>Bus 01</span>
            <button type="button" onClick={() => setPaused(!paused)}>{paused ? '▶ Resume demo' : 'Ⅱ Pause demo'}</button>
          </div>
        </figure>
      </div>
      <Hardware />
    </section>
  )
}
