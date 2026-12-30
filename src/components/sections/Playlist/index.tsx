"use client"
import { useState, useRef, useEffect } from 'react'
import styles from './Playlist.module.css'

function Pulse(){
  return <svg className={styles.pulse} viewBox="-220 -220 440 440" aria-hidden="true">
    <defs>
      <linearGradient id="pulse-light" x2="1" y2="1">
        <stop stopColor="#abff59"/><stop offset=".45" stopColor="#1ed760"/><stop offset="1" stopColor="#00ebf8"/>
      </linearGradient>
    </defs>
    <g fill="none">
      {[0,1,2].map(i=><circle key={i} className={styles.echo} r={108+i*42} stroke="#4effaa"
        style={{animationDelay:`${-i*1.4}s`}}/>)}
      {[0,1].map(layer=><g key={layer} className={styles.ribbon} stroke="url(#pulse-light)">
        {Array.from({length:16},(_,i)=><path key={i} transform={`rotate(${i*3+layer*90})`}
          strokeOpacity={.13+i*.028} strokeWidth={i===15?2:1}
          d="M0 -158 C65 -213 178 -199 160 -96 S209 0 163 83 S54 110 0 162 S-171 204 -154 94 S-207 -7 -160 -84 S-60 -106 0 -158Z"/>)}
        <circle cx="0" cy="-158" r="3" fill="#efffff" stroke="none"/>
      </g>)}
      <circle r="115" stroke="#6affe1" strokeDasharray="1 5" opacity=".6"/>
    </g>
    <circle r="107" fill="#02140d" stroke="#1ed760" strokeOpacity=".3"/>
    <svg x="-74" y="-74" width="148" height="148" viewBox="0 0 24 24" fill="#1ed760">
      <path d="M12 0C5.371 0 0 5.371 0 12c0 6.629 5.371 12 12 12s12-5.371 12-12C24 5.371 18.629 0 12 0zm5.483 17.318a.747.747 0 0 1-1.027.247c-2.812-1.722-6.356-2.111-10.534-1.157a.746.746 0 0 1-.325-1.456c4.659-1.045 8.633-.602 11.73 1.312a.746.746 0 0 1 .256 1.054zm1.467-3.262a.93.93 0 0 1-1.28.309c-3.213-1.964-8.107-2.532-11.887-1.386a.93.93 0 0 1-.533-1.78c4.295-1.289 9.78-.645 13.437 1.566.432.264.569.83.263 1.29zm.124-3.389a1.115 1.115 0 0 1-1.536.37c-3.668-2.222-9.266-2.428-12.632-1.33a1.115 1.115 0 0 1-.647-2.133c3.932-1.195 10.199-.946 14.473 1.523a1.115 1.115 0 0 1 .342 1.57z"/>
    </svg>
  </svg>
}

export default function Playlist() {
  const [expanded,setExpanded] = useState(false)
  const [still,setStill] = useState(false)
  const [visible,setVisible] = useState(false)
  const deck = useRef<HTMLDivElement>(null)
  const paused = still || !visible
  useEffect(()=>{
    const el = deck.current!
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
    observer.observe(el)
    // Re-align the deep link once fonts settle unless the visitor has moved on.
    const controller = new AbortController()
    const { signal } = controller
    if(location.hash==='#playlist'){
      for(const event of ['wheel','touchstart','keydown','pointerdown']){
        window.addEventListener(event,()=>controller.abort(),{passive:true,signal})
      }
    } else controller.abort()
    const timer = window.setTimeout(async()=>{
      await document.fonts.ready
      if(!signal.aborted && location.hash==='#playlist'){
        el.closest('section')?.scrollIntoView({behavior:'instant'})
      }
      controller.abort()
    },350)
    return () => {
      controller.abort()
      window.clearTimeout(timer)
      observer.disconnect()
    }
  },[])

  return (
    <section id="playlist" className={styles.section} aria-labelledby="sounds-title">
      <div className={`container ${styles.layout}`}>
        <div ref={deck} className={styles.deck} data-paused={paused}>
          <Pulse/>
          <button type="button" aria-label={still?'Resume animation':'Pause animation'} className={styles.motion} onClick={()=>setStill(!still)}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{display:'block',margin:'auto'}}><path d={still?'M3 1L15 8 3 15Z':'M3 2h3v12H3zM10 2h3v12h-3z'}/></svg>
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
