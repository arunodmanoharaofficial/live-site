"use client"
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import styles from './About.module.css'
import { animate, stagger, svg } from "animejs"

const fields = [
  {name:'Web', role:'Web Developer', color:'#55ffbb', mark:'M17 6l-5 20M8 10l-6 6 6 6M23 10l6 6-6 6', text:'I build websites and dashboards with React and Next.js. This portfolio is where I experiment with motion and interaction.'},
  {name:'Security', role:'Cybersecurity Student', color:'#57eaff', mark:'M16 3 5 7v8q0 9 11 14 11-5 11-14V7ZM10 16l4 4 8-9', text:'I study how applications and networks stay secure. I also build tools to automate VPN setup with Python, Docker and WireGuard.'},
  {name:'IoT', role:'IoT Developer', color:'#c3ff76', mark:'M7 7h18v18H7ZM12 12h8v8h-8ZM12 2v5m8-5v5M12 25v5m8-5v5M2 12h5m-5 8h5M25 12h5m-5 8h5', text:'I’m building TrackerOS to show where highway buses are and how fast they’re moving. An ESP32-C3 sends GPS readings to a shared map.'}
]

const modes = ['Mosaic','Circuit','Deck','Halo'] as const
type Mode = typeof modes[number]
type Field = typeof fields[number]

function Artwork({mode,field,index}:{mode:Mode,field:Field,index:number}) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const el = root.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const parts = (part:string) => el.querySelectorAll<HTMLElement>('[data-'+part+']')
    const runs: ReturnType<typeof animate>[] = []
    const stop = () => runs.splice(0).reverse().forEach(run=>run.revert())
    let visible = false
    const play = () => {
      stop()
      if(!visible || motion.matches) return
      if(mode==='Mosaic'){
        runs.push(animate(parts('tile'), {
          opacity:[0,1], scale:[.1,1], rotateY:[90,0], y:[24,0],
          delay:stagger(135,{grid:[7,7],from:'center'}),duration:860,ease:'outExpo'
        }))
        runs.push(animate(parts('pass'),{rotateX:[22,0],y:[26,0],duration:1200,ease:'outExpo'}))
      }else if(mode==='Circuit'){
        const lines = el.querySelectorAll<SVGPathElement>('path[data-wire]')
        runs.push(animate(svg.createDrawable(lines),{draw:['0 0','0 1'],duration:1100,delay:stagger(55),ease:'inOutQuad'}))
        runs.push(animate(parts('chip'),{scale:[.72,1],rotate:[-12,0],opacity:[0,1],duration:1150,ease:'outExpo'}))
        runs.push(animate(el.querySelectorAll('circle'),{opacity:[0,1],delay:stagger(55,{start:820}),duration:450}))
      }else if(mode==='Deck'){
        runs.push(animate(parts('card'),{
          rotate:(_,i)=>[0,[-16,13,-3][i]], x:(_,i)=>['0%', ['-13%','13%','0%'][i]],
          y:(_,i)=>[i===2?'-24%':'15%','0%'],rotateY:[-70,0],opacity:[0,1],
          delay:stagger(195),duration:1150,ease:'outBack'
        }))
      }else{
        runs.push(animate(parts('wheel'),{rotate:[-140,0],scale:[.78,1],duration:2300,ease:'outExpo'}))
        runs.push(animate(parts('face'),{scale:[0,1],delay:130,duration:1180,ease:'outBack'}))
      }
      runs.push(animate(parts('caption'),{opacity:[0,1],y:[14,0],delay:550,duration:620,ease:'outExpo'}))
    }
    const observer = new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting===visible) return
      visible = entry.isIntersecting
      if(visible) play()
      else stop()
    },{threshold:0.25})
    observer.observe(el)
    motion.addEventListener('change',play)
    return ()=>{observer.disconnect();motion.removeEventListener('change',play);stop()}
  },[mode])

  const photo=<Image src="/profile.jpg" alt="" width={360} height={360}/>
  const caption=<div data-caption="" className={styles.caption}>
    <strong>{field.role}</strong><span>Open for freelance</span>
  </div>
  return <div ref={root} className={styles.art} role="img" aria-label={'Arunod Manohara, '+field.role+', open for freelance'}>
    {mode==='Mosaic' && <div className={styles.badge}>
      <div className={styles.pass} data-pass="">
        <div className={styles.head}><b>AM</b><span className={styles.slot}/><span>LK / 0{index+1}</span></div>
        <div className={styles.photo}>
          {Array.from({length:49},(_,i)=><i key={i} data-tile="" style={{
            backgroundPosition:(i%7)*100/6+'% '+Math.floor(i/7)*100/6+'%'
          }}/>)}
          <span className={styles.corners}/>
        </div>
        <div data-caption="">
          <div className={styles.role}>{field.role}</div>
          <div className={styles.end}><span>Open for freelance</span><i/></div>
        </div>
      </div>
    </div>}
    {mode==='Circuit' && <>
      <svg className={styles.wires} viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1.8">
        {[0,90,180,270].map(angle=><g key={angle} transform={'rotate('+angle+' 200 200)'}>
          {[58,30,8,30,58].map((y,i)=>{
            const x=200+(i-2)*32
            const end=x+(i-2)*28
            return <g key={i}>
              <path data-wire="" d={`M${x} 110V${y+60} L${end} ${y+4} V${y}`}/>
              <circle cx={end} cy={y} r="4" fill="#071c19"/>
            </g>
          })}
        </g>)}
      </svg>
      <div data-chip="" className={styles.chip}>{photo}<b>AM / 0{index+1}</b></div>
      {caption}
    </>}
    {mode==='Deck' && <div className={styles.deck}>
      {[1,2,0].map(n=><div data-card="" className={styles.card} key={n} style={{'--paper':fields[(index+n)%3].color} as CSSProperties}>
        <div className={styles.serial}><b>AM</b><span>LK / 0{(index+n)%3+1}</span></div>
        {n===0 && <>{photo}{caption}</>}
      </div>)}
    </div>}
    {mode==='Halo' && <>
      <div className={styles.halo}>
        <svg data-wheel="" viewBox="0 0 360 360">
          <defs><path id="about-circle" d="M180 180m-148 0a148 148 0 1 1 296 0a148 148 0 1 1-296 0"/></defs>
          <circle cx="180" cy="180" r="174" stroke="currentColor" fill="none" strokeDasharray="1 5" strokeWidth="7"/>
          <text fill="currentColor" fontSize="18" fontWeight="600">
            <textPath href="#about-circle" textLength="929" lengthAdjust="spacing">ARUNOD MANOHARA ✳ SRI LANKA ✳ {field.name.toUpperCase()} ✳ </textPath>
          </text>
        </svg>
        <div data-face="">{photo}</div>
      </div>
      {caption}
    </>}
  </div>
}

export default function About() {
  const [index,setIndex] = useState(0)
  const [mode,setMode] = useState<Mode>('Mosaic')
  const [take,setTake] = useState(0)
  const badge = useRef<HTMLDivElement>(null)
  const field = fields[index]
  useEffect(()=>{
    const read = () => {
      const name = new URLSearchParams(location.search).get('about')
      setMode(modes.find(m=>m===name) ?? 'Mosaic')
    }
    const frame=requestAnimationFrame(read)
    window.addEventListener('popstate',read)
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('popstate',read)}
  },[])
  function choose(m:Mode){
    setMode(m)
    setTake(n=>n+1)
    const url=new URL(location.href)
    url.searchParams.set('about',m)
    url.hash='about'
    history.replaceState(history.state,'',url)
  }
  function tilt(event:PointerEvent<HTMLDivElement>){
    if(event.pointerType!=='mouse' || !badge.current) return
    const box=event.currentTarget.getBoundingClientRect()
    const x=(event.clientX-box.left)/box.width-.5
    const y=(event.clientY-box.top)/box.height-.5
    badge.current.style.setProperty('--tiltX', -y*20+'deg')
    badge.current.style.setProperty('--tiltY', x*24+'deg')
  }
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`container ${styles.layout}`} style={{'--tone':field.color} as CSSProperties}>
        <div>
          <span className="section-label">01. About me</span>
          <h2 id="about-title" className={styles.title}>Arunod<br/><span>Manohara.</span></h2>
          <p className={styles.bio}>I’m a web developer studying cybersecurity at <strong>SLIIT</strong> in Sri Lanka. I work on everything from browser interfaces to GPS trackers.</p>
          <div className={styles.choices} role="group" aria-label="Explore my work">
            {fields.map((item,i)=>(
              <button type="button" key={item.name} aria-pressed={index===i} onClick={()=>setIndex(i)}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 32 32" stroke="currentColor" fill="none" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d={item.mark}/></svg>
                {item.name}
              </button>
            ))}
          </div>
          <div className={styles.detail} aria-live="polite"><p key={field.name}>{field.text}</p></div>
        </div>

        <div className={styles.preview}>
          <div className={styles.stage} onPointerMove={tilt} onPointerLeave={()=>badge.current?.removeAttribute('style')}>
            <div className={styles.tilt} ref={badge}>
              <Artwork mode={mode} field={field} index={index} key={mode+index+':'+take}/>
            </div>
          </div>
          <div className={styles.picker} role="group" aria-label="About animation">
            {modes.map(m=><button key={m} aria-pressed={m===mode} onClick={()=>choose(m)}>{m}</button>)}
            <button aria-label="Replay animation" onClick={()=>setTake(t=>t+1)}>↻</button>
          </div>
        </div>
      </div>
    </section>
  )
}
