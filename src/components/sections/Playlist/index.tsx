"use client"
import { useState } from 'react'
import styles from './Playlist.module.css'

export default function Playlist() {
  const [expanded,setExpanded] = useState(false)
  const [still,setStill] = useState(false)
  return (
    <section id="playlist" aria-labelledby="sounds-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.deck} data-still={still}>
          <div className={styles.disc} aria-hidden="true">
            <svg className={styles.label} viewBox="0 0 160 160">
              <defs>
                <linearGradient id="islandSky" x2="0" y2="1">
                  <stop stopColor="#15e8f3"/><stop offset=".55" stopColor="#63ffab"/><stop offset="1" stopColor="#1fb5a2"/>
                </linearGradient>
                <path id="islandType" d="M15 84a65 65 0 1 1 130 0"/>
              </defs>
              <circle cx="80" cy="80" r="80" fill="url(#islandSky)"/>
              <circle cx="88" cy="80" r="33" fill="#ffe59d"/>
              <g fill="#032d2b">
                <text fontSize="12" fontFamily="monospace" fontWeight="bold" letterSpacing="2.2"><textPath href="#islandType" startOffset="50%" textAnchor="middle">SRI LANKAN SOUNDS</textPath></text>
                <path d="M0 90Q33 82 69 105L160 97V160H0Z"/>
                <path d="M39 97Q52 79 45 52Q59 76 45 97M46 55Q26 31 14 63Q27 53 46 55Q20 55 28 78Q36 61 46 55Q60 62 67 73Q67 52 46 55Q59 44 76 52Q65 32 46 55Q46 31 28 31Z"/>
              </g>
              <path stroke="#002e2c" strokeWidth="2.5" d="M47 85H145M59 91H149M68 96H132"/>
              <text fill="#8fffda" x="80" y="123" textAnchor="middle" fontSize="13" fontWeight="bold" fontFamily="monospace">ARUNOD</text>
              <text fill="#8fffda" x="80" y="136" textAnchor="middle" fontSize="7" letterSpacing="2">SIDE A</text>
              <circle cx="80" cy="80" r="6" fill="#021813" stroke="#c5eee1" strokeWidth="2"/>
            </svg>
          </div>
          <svg className={styles.arm} viewBox="0 0 500 460" aria-hidden="true">
            <defs><linearGradient id="steel" x2="1" y2=".15">
              <stop stopColor="#427a74"/><stop offset=".35" stopColor="#edfff9"/><stop offset=".7" stopColor="#6b8f8b"/><stop offset="1" stopColor="#204540"/>
            </linearGradient></defs>
            <circle cx="447" cy="62" r="33" fill="#101e1d" stroke="#547772" strokeWidth="3"/>
            <circle cx="447" cy="62" r="24" fill="url(#steel)"/>
            <path d="M447 62L436 242Q435 253 424 261L362 306" stroke="#061611" strokeWidth="16" fill="none"/>
            <path d="M447 62L436 242Q435 253 424 261L362 306" stroke="url(#steel)" strokeWidth="10" fill="none"/>
            <circle cx="447" cy="62" r="10" fill="#17312e"/>
            <g transform="translate(363 305) rotate(-36)">
              <rect x="-23" y="-14" width="53" height="28" rx="5" fill="#152525" stroke="#68938c"/>
              <rect x="-23" y="-14" width="8" height="28" rx="2" fill="#38ffc0"/>
              <circle cx="15" r="4" fill="#799993"/>
            </g>
          </svg>
          <button type="button" className={styles.motion} onClick={()=>setStill(!still)}>
            {still ? '↻ Spin record' : 'Ⅱ Pause spin'}
          </button>
        </div>
        <div className={styles.info}>
          <span className="section-label">04. Playlist</span>
          <h2 id="sounds-title" className={styles.title}>Sri Lankan<br/><span>Sounds</span></h2>
          <div id="spotify-player">
            <iframe
              src="https://open.spotify.com/embed/playlist/0JPOU2cabJD7ebgLceMKgL?utm_source=generator&theme=0"
              width="100%"
              height={expanded ? 352 : 152}
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Sri Lankan Sounds Spotify playlist"
              className={styles.iframe}
            />
          </div>
          <div className={styles.actions}>
            <a href="https://open.spotify.com/playlist/0JPOU2cabJD7ebgLceMKgL" target="_blank" rel="noopener noreferrer">Open in Spotify ↗</a>
            <button type="button" aria-controls="spotify-player" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded ? 'Hide tracks −' : 'Show tracks +'}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
