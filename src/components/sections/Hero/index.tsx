import type { CSSProperties } from 'react'
import Image from 'next/image'
import s from './Hero.module.css'

const role = 'Web Developer & Cybersecurity Student'

// Reserve every glyph's space before the first frame, including on wrapped lines.
function Role() {
  return (
    <p className={s.role}>
      <span className={s.accessible}>{role}</span>
      <span aria-hidden="true">
        {Array.from(role, (letter, i) => (
          <span
            key={i}
            className={letter === '&' ? s.accent : undefined}
            style={{ '--index': i } as CSSProperties}
          >{letter}</span>
        ))}
      </span>
    </p>
  )
}

export default function Hero(){
  return <section className={s.hero} id="home">
    <div className={s.stage}>
      <div className={s.copy}>
        <p className={s.kicker}>Founder / GODSOFDATA</p>
        <h1><span>Arunod</span>{' '}<span>Manohara.</span></h1>
        <Role/>
        <div className={s.links}>
          <a href="#projects">View projects ↗</a>
          <a href="#contact">Get in touch</a>
          <a href="https://arunod.us/resume.pdf" target="_blank" rel="noopener noreferrer">CV ↗</a>
        </div>
      </div>
      <div className={s.poster}>
        <div className={s.print}>
          <Image src="/profile.jpg" priority width={420} height={420} alt="Arunod Manohara"/>
          <div><b>AM</b><span>SRI LANKA</span></div>
        </div>
      </div>
    </div>
  </section>
}
