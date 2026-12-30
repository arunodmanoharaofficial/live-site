"use client"
import { animate } from 'animejs'
import { useState, useRef, useEffect } from 'react'
import styles from './Playlist.module.css'

const modes = ['Pulse','Spectrum','Tape','Island','Vinyl'] as const
type Mode = typeof modes[number]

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

function Spectrum(){
  return <svg className={styles.spectrum} viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="194" stroke="#6fffd870" fill="none" strokeWidth="2" strokeDasharray="1 7"/>
    {Array.from({length:96},(_,i)=>
      <g key={i} transform={`rotate(${i*3.75} 200 200)`}>
        <rect data-bar="" x="197.5" y="21" width="5" height="42" rx="2.5" fill={i%48<16?'#bafe52':i%48<32?'#30ffb7':'#2be5ff'}/>
      </g>)}
  </svg>
}

function Tape(){
  return <svg aria-hidden="true" className={styles.tape} viewBox="0 0 480 306">
    <defs>
      <linearGradient id="shell" x2=".35" y2="1"><stop stopColor="#35665e"/><stop offset=".45" stopColor="#102e2b"/><stop offset="1" stopColor="#041311"/></linearGradient>
      <linearGradient id="paper" x2="1" y2=".3"><stop stopColor="#f4ffdd"/><stop offset="1" stopColor="#9cffda"/></linearGradient>
      <g id="hub">
        <circle r="43" fill="#0a1311" stroke="#6f9488" strokeWidth="2"/>
        <circle r="35" stroke="#455a50" strokeWidth="7" fill="none" strokeDasharray="2 2"/>
        <g className={styles.reel}>
          <circle r="26" fill="#d6ffe8"/><circle r="18" fill="#031712"/>
          {Array.from({length:6},(_,i)=><rect key={i} x="-3" y="-19" width="6" height="7" fill="#d6ffe8" transform={`rotate(${i*60})`}/>)}
          <circle cy="-22" r="2.6" fill="#005546"/>
        </g>
      </g>
    </defs>
    <rect x="3" y="3" width="474" height="300" rx="24" fill="url(#shell)" stroke="#6dc6ac" strokeWidth="3"/>
    <rect x="12" y="12" width="456" height="282" rx="18" fill="none" stroke="#001916" strokeWidth="3"/>
    <rect x="32" y="31" width="416" height="201" rx="13" fill="url(#paper)"/>
    <g fill="#052621" fontFamily="monospace" fontWeight="bold">
      <rect x="46" y="43" width="37" height="37" rx="5"/>
      <text x="55" y="71" fontSize="27" fill="#afffe0">A</text>
      <text x="96" y="69" fontSize="24" letterSpacing="1">SRI LANKAN SOUNDS</text>
      <text x="390" y="69" fontSize="18">C60</text>
      <path stroke="#173d34" d="M96 78H433"/>
      <text x="49" y="218" fontSize="14" letterSpacing="2">ARUNOD</text>
      <text x="431" y="218" fontSize="13" textAnchor="end">STEREO / 01</text>
    </g>
    {['#ff875c','#ffcb57','#a7e74c','#08cbb7'].map((fill,i)=><rect key={fill} x="32" y={100+i*21} width="416" height="21" fill={fill}/>)}
    <rect x="87" y="87" width="306" height="109" rx="52" fill="#062522" stroke="#001511" strokeWidth="5"/>
    <use href="#hub" x="145" y="141"/><use href="#hub" x="335" y="141"/>
    <rect x="198" y="119" width="84" height="44" rx="5" fill="#020d0c" stroke="#436458"/>
    {Array.from({length:12},(_,i)=><rect key={i} data-meter="" x={205+i*6} y="126" width="3.5" height="30" fill="#73ffd1"/>)}
    <path d="M84 296L108 246H372L396 296Z" fill="url(#shell)" stroke="#4c756b"/>
    {[132,186,294,348].map(x=><circle key={x} cx={x} cy="277" r="10" fill="#041511" stroke="#789d92"/>)}
    {[[22,22],[458,22],[22,284],[458,284],[240,264]].map(([x,y])=><g key={x+'-'+y} transform={`translate(${x} ${y})`}><circle r="7" fill="#91aaa0"/><path stroke="#08201b" strokeWidth="2" d="M-4 0H4M0 -4V4"/></g>)}
  </svg>
}

function Island(){
  return <svg aria-hidden="true" className={styles.island} viewBox="0 0 400 400">
    <defs>
      <clipPath id="coast"><circle cx="200" cy="200" r="182"/></clipPath>
      <linearGradient id="dusk" x2="0" y2="1"><stop stopColor="#18465e"/><stop offset=".4" stopColor="#ff8c76"/><stop offset=".62" stopColor="#ffdb84"/></linearGradient>
      <linearGradient id="tide" x2="0" y2="1"><stop stopColor="#10c9ba"/><stop offset="1" stopColor="#022034"/></linearGradient>
      <g id="palm">
        <path fill="#041e21" d="M0 0Q32 -90 -20 -163Q44 -92 16 0Z"/>
        <g className={styles.fronds} fill="#041e21">
          {[-92,-53,-22,16,54,88].map(a=><path key={a} transform={`rotate(${a} -20 -162)`} d="M-20 -162Q-38 -231 26 -238Q0 -224 -2 -210L-9 -215L-6 -204L-13 -196L-10 -194Z"/>)}
        </g>
      </g>
    </defs>
    <g clipPath="url(#coast)">
      <rect width="400" height="400" fill="url(#dusk)"/>
      <circle className={styles.sun} cx="235" cy="185" r="71" fill="#fff4ab"/>
      <path fill="#254852" d="M0 215L76 179L133 207L155 205L202 225L282 218L349 189L403 169V264H0Z"/>
      <rect y="227" width="400" height="180" fill="url(#tide)"/>
      {Array.from({length:23},(_,i)=><rect key={i} data-ripple="" x={233-(i%5)*6-i*.75} y={230+i*5} width={8+(i%5)*11+i*1.5} height="2.7" rx="1" fill="#ffed96"/>)}
      <g className={styles.birds} fill="none" stroke="#092527" strokeWidth="3" strokeLinecap="round">
        <path d="M196 93q10 0 15 8q4 -9 14 -11M233 81q7 0 11 6q4 -7 11 -8M252 106q6 1 9 5q3 -5 8 -6"/>
      </g>
      <use href="#palm" transform="translate(112 298) rotate(-5)"/>
      <use href="#palm" transform="translate(70 303) rotate(22) scale(.69)"/>
      <path fill="#031d1e" d="M0 250Q95 256 171 315T400 302V400H0Z"/>
    </g>
    <circle cx="200" cy="200" r="182" fill="none" stroke="#a4ffe8" strokeWidth="2"/>
    <circle cx="200" cy="200" r="193" fill="none" stroke="#8cffd4" strokeDasharray="1 6" strokeWidth="4"/>
  </svg>
}

export default function Playlist() {
  const [expanded,setExpanded] = useState(false)
  const [still,setStill] = useState(false)
  const [mode,setMode] = useState<Mode>('Pulse')
  const [visible,setVisible] = useState(false)
  const deck = useRef<HTMLDivElement>(null)
  const paused = still || !visible
  const runs = useRef<ReturnType<typeof animate>[]>([])

  useEffect(()=>{
    const el = deck.current!
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
    observer.observe(el)
    const init = requestAnimationFrame(()=>{
      const name = new URLSearchParams(location.search).get('playlist')
      setMode(modes.find(m=>m===name) ?? 'Pulse')
    })
    const timer = window.setTimeout(async()=>{
      await document.fonts.ready
      if(location.hash==='#playlist' && el.isConnected && !interacted) el.closest('section')?.scrollIntoView({behavior:'instant'})
    },350)
    let interacted = false
    const cancel = () => { interacted = true }
    const events = ['wheel','touchstart','keydown','pointerdown']
    events.forEach(event=>window.addEventListener(event,cancel,{passive:true}))
    return ()=>{
      cancel()
      window.clearTimeout(timer)
      cancelAnimationFrame(init)
      events.forEach(event=>window.removeEventListener(event,cancel))
      observer.disconnect()
    }
  },[])

  useEffect(()=>{
    const el = deck.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const list = runs.current
    const setup = () => {
      list.splice(0).forEach(a=>a.revert())
      if(motion.matches) return
      const ripple = mode==='Island'
      const targets = el.querySelectorAll('[data-bar],[data-meter],[data-ripple]')
      if(targets.length){
        list.push(animate(targets,{
          ...(ripple ? {scaleX:[.28,1.45],opacity:[.28,1]} : {scaleY:[.22,1],opacity:[.54,1]}),
          duration:(_,i)=>(ripple?940:480)+((i*13)%7)*57,
          delay:(_,i)=>(i%12)*41,
          loop:true,alternate:true,ease:'inOutSine',
          autoplay:el.dataset.paused!=='true'
        }))
      }
    }
    setup()
    motion.addEventListener('change',setup)
    return ()=>{
      motion.removeEventListener('change',setup)
      list.splice(0).forEach(a=>a.revert())
    }
  },[mode])

  useEffect(()=>{
    runs.current.forEach(a=>paused?a.pause():a.resume())
  },[paused,mode])

  function choose(item:Mode){
    const url = new URL(location.href)
    url.searchParams.set('playlist',item)
    url.hash='playlist'
    history.replaceState(history.state,'',url)
    setMode(item)
  }
  return (
    <section id="playlist" className={styles.section} aria-labelledby="sounds-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.showcase}>
          <div ref={deck} className={styles.deck} data-mode={mode} data-paused={paused} data-still={still}>
            {mode==='Pulse' ? <Pulse/> : mode==='Tape' ? <Tape/> : mode==='Island' ? <Island/> : <>
              {mode==='Spectrum' && <Spectrum/>}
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
          {mode==='Vinyl' && <svg className={styles.arm} viewBox="0 0 500 460" aria-hidden="true">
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
          </svg>}
            </>}
          </div>
          <div className={styles.picker} role="group" aria-label="Playlist artwork">
            {modes.map(m=><button type="button" key={m} aria-pressed={m===mode} onClick={()=>choose(m)}>{m}</button>)}
            <button type="button" aria-label={still?'Resume animation':'Pause animation'} className={styles.motion} onClick={()=>setStill(!still)}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{display:'block',margin:'auto'}}><path d={still?'M3 1L15 8 3 15Z':'M3 2h3v12H3zM10 2h3v12h-3z'}/></svg>
            </button>
          </div>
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
