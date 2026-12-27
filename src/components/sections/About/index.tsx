"use client"
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import styles from './About.module.css'
import { animate } from "animejs"

const fields = [
  {name:'Web', role:'Web Developer', color:'#55ffbb', mark:'M17 6l-5 20M8 10l-6 6 6 6M23 10l6 6-6 6', text:'I build websites and dashboards with React and Next.js. This portfolio is where I experiment with motion and interaction.'},
  {name:'Security', role:'Cybersecurity Student', color:'#57eaff', mark:'M16 3 5 7v8q0 9 11 14 11-5 11-14V7ZM10 16l4 4 8-9', text:'I study how applications and networks stay secure. I also build tools to automate VPN setup with Python, Docker and WireGuard.'},
  {name:'IoT', role:'IoT Developer', color:'#c3ff76', mark:'M7 7h18v18H7ZM12 12h8v8h-8ZM12 2v5m8-5v5M12 25v5m8-5v5M2 12h5m-5 8h5M25 12h5m-5 8h5', text:'I’m building TrackerOS to show where highway buses are and how fast they’re moving. An ESP32-C3 sends GPS readings to a shared map.'}
]

type Field = typeof fields[number]

function Halo({field}:{field:Field}) {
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
      runs.push(animate(parts('wheel'),{rotate:[-140,0],scale:[.78,1],duration:2300,ease:'outExpo'}))
      runs.push(animate(parts('face'),{scale:[0,1],delay:130,duration:1180,ease:'outBack'}))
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
  },[])

  const photo=<Image src="/profile.jpg" alt="" width={360} height={360}/>
  const caption=<div data-caption="" className={styles.caption}>
    <strong>{field.role}</strong><span>Open for freelance</span>
  </div>
  return <div ref={root} className={styles.art} role="img" aria-label={'Arunod Manohara, '+field.role+', open for freelance'}>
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
  </div>
}

export default function About() {
  const [index,setIndex] = useState(0)
  const portrait = useRef<HTMLDivElement>(null)
  const field = fields[index]
  function tilt(event:PointerEvent<HTMLDivElement>){
    if(event.pointerType!=='mouse' || !portrait.current) return
    const box=event.currentTarget.getBoundingClientRect()
    const x=(event.clientX-box.left)/box.width-.5
    const y=(event.clientY-box.top)/box.height-.5
    portrait.current.style.setProperty('--tiltX', -y*20+'deg')
    portrait.current.style.setProperty('--tiltY', x*24+'deg')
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

        <div className={styles.portrait}>
          <div className={styles.stage} onPointerMove={tilt} onPointerLeave={()=>portrait.current?.removeAttribute('style')}>
            <div className={styles.tilt} ref={portrait}>
              <Halo field={field} key={field.name}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
