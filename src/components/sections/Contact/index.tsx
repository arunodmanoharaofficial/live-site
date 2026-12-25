"use client"
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import styles from './Contact.module.css'

const email = 'contact@arunod.us'

export default function Contact() {
  const scene = useRef<HTMLAnchorElement>(null)
  const address = useRef<HTMLAnchorElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const [visible,setVisible] = useState(false)
  const [status,setStatus] = useState('')

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting), {threshold:0.25})
    observer.observe(scene.current!)
    return ()=>{ observer.disconnect(); window.clearTimeout(timer.current) }
  },[])

  async function copy(){
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      const selection = window.getSelection()
      if (selection && address.current) {
        selection.selectAllChildren(address.current)
        setStatus('Email selected — copy manually')
      } else setStatus('Select and copy the address')
    }
    timer.current=window.setTimeout(()=>setStatus(''),2600)
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.content}>
          <span className="section-label">06. Contact</span>
          <h2 id="contact-title" className={styles.heading}>Let’s build<br/><span>something.</span></h2>
          <p className={styles.intro}>Working on a web app or a connected device? Tell me what you’re building. I’ll get back to you within 24 hours.</p>
          <div className={styles.actions}>
            <a ref={address} className={styles.email} href={'mailto:'+email}>{email}</a>
            <button className={styles.copy} type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                {status==='Email copied'?<path d="m4 12 5 5L20 6"/>:<><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1"/></>}
              </svg>
            </button>
          </div>
          <span role="status" className={styles.feedback}>{status}</span>
          <div className={styles.meta}>
            <a href="https://www.linkedin.com/in/arunod-manohara-7613b6230/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <span>SLIIT University, Sri Lanka</span>
          </div>
        </div>
        <a className={styles.scene} ref={scene} data-open={visible} href={'mailto:'+email} aria-label="Write an email to Arunod">
          <div className={styles.envelope} aria-hidden="true">
            <div className={styles.flap}/>
            <div className={styles.letter}>
              <Image src="/profile.jpg" width={60} height={60} alt="" />
              <small>TO / 01</small>
              <b>Arunod Manohara</b>
              <span>Open for collaboration</span>
            </div>
            <div className={styles.pocket}/>
            <div className={styles.fold}/>
            <div className={styles.seal}>
              <svg viewBox="0 0 32 32" width="55%" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <path d="M3 14 29 3l-9 26-6-11Z M14 18 29 3"/>
              </svg>
            </div>
          </div>
          <span className={styles.caption}>Write an email ↗</span>
        </a>
      </div>
    </section>
  )
}
