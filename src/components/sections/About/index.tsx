"use client"
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import styles from './About.module.css'

const fields = [
  {name:'Web', role:'Web Developer', color:'#55ffbb', mark:'M17 6l-5 20M8 10l-6 6 6 6M23 10l6 6-6 6', text:'I build websites and dashboards with React and Next.js. This portfolio is where I experiment with motion and interaction.'},
  {name:'Security', role:'Cybersecurity Student', color:'#57eaff', mark:'M16 3 5 7v8q0 9 11 14 11-5 11-14V7ZM10 16l4 4 8-9', text:'I study how applications and networks stay secure. I also build tools to automate VPN setup with Python, Docker and WireGuard.'},
  {name:'IoT', role:'IoT Developer', color:'#c3ff76', mark:'M7 7h18v18H7ZM12 12h8v8h-8ZM12 2v5m8-5v5M12 25v5m8-5v5M2 12h5m-5 8h5M25 12h5m-5 8h5', text:'I’m building TrackerOS to show where highway buses are and how fast they’re moving. An ESP32-C3 sends GPS readings to a shared map.'}
]

export default function About() {
  const [index,setIndex] = useState(0)
  const [visible,setVisible] = useState(false)
  const badge = useRef<HTMLDivElement>(null)
  const field = fields[index]
  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.intersectionRatio >= .25),{threshold:[0,.25]})
    observer.observe(badge.current!)
    return ()=>observer.disconnect()
  },[])
  function tilt(event:PointerEvent<HTMLDivElement>){
    if(event.pointerType!=='mouse' || !badge.current) return
    const box=event.currentTarget.getBoundingClientRect()
    const x=(event.clientX-box.left)/box.width-.5
    const y=(event.clientY-box.top)/box.height-.5
    badge.current.style.setProperty('--tiltX', -y*20+'deg')
    badge.current.style.setProperty('--tiltY', x*24+'deg')
  }
  return (
    <section id="about" aria-labelledby="about-title">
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
        <div className={styles.stage} onPointerMove={tilt} onPointerLeave={()=>badge.current?.removeAttribute('style')}>
          <div ref={badge} className={styles.badge} data-visible={visible}>
            <div className={styles.pass}>
              <div className={styles.head}><b>AM</b><span className={styles.slot}/><span>LK / 0{index+1}</span></div>
              <div className={styles.photo}>
                <Image src="/profile.jpg" alt="Arunod Manohara" width={360} height={360}/>
                <div className={styles.reveal} key={field.name} aria-hidden="true"/>
                <span aria-hidden="true" className={styles.corners}/>
              </div>
              <div className={styles.role} key={field.role}>{field.role}</div>
              <div className={styles.end}><span>Open for freelance</span><i aria-hidden="true"/></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
