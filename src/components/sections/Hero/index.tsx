import Image from 'next/image'
import s from './Hero.module.css'

export default function Hero(){
  return <section className={s.hero} id="home">
    <div className={s.stage}>
      <div className={s.copy}>
        <p className={s.kicker}>Founder / GODSOFDATA</p>
        <h1>Arunod{' '}<span>Manohara.</span></h1>
        <p className={s.role}>Web Developer <span>&amp;</span> Cybersecurity Student</p>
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
