"use client"
import { useState, type CSSProperties } from 'react'
import s from './About.module.css'

const fields = [
  { name:'Web development', color:'#62ffc0', text:'I build websites and dashboards with React and Next.js. This portfolio is where I experiment with motion and interaction.', caption:'Code → Interface' },
  { name:'Cybersecurity', color:'#55e1ff', text:'I study application and network security at SLIIT. I use Python, Docker and WireGuard to automate VPN setup.', caption:'Device → VPN tunnel → Server' },
  { name:'IoT & hardware', color:'#b7ff4d', text:'I’m building TrackerOS to help dispatchers follow highway buses. An ESP32-C3 sends GPS readings over Wi-Fi to a fleet map.', caption:'GPS → ESP32-C3 → Fleet map' },
]

function Illustration({index}:{index:number}){
  return <svg viewBox="0 0 460 320" aria-hidden="true" className={s.art}>
    <defs>
      <linearGradient id="slab" x2="1" y2="1"><stop stopColor="currentColor" stopOpacity=".35"/><stop offset="1" stopColor="#01201d"/></linearGradient>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".25"/></pattern>
    </defs>
    <rect width="460" height="320" fill="url(#dots)"/>
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {index===0 ? <>
        {[2,1,0].map(n=><g key={n} transform={`translate(${n*29} ${-n*23})`}>
          <g className={s.layer} style={{animationDelay:n*.08+'s'}}>
            <rect x="63" y="89" width="276" height="184" rx="15" fill="#031c19"/>
            <rect x="63" y="89" width="276" height="184" rx="15" fill="url(#slab)"/>
            <path d="M63 121H339"/>
            {[83,95,107].map(x=><circle key={x} cx={x} cy="105" r="2" fill="currentColor"/>)}
            {n===0&&<>
              <path className={s.draw} d="M114 174l-22 21 22 21m27-52-17 62m28-52 22 21-22 21" strokeWidth="6"/>
              <rect x="200" y="149" width="112" height="90" rx="6" opacity=".45"/>
              {[39,15,28,53,42,64].map((height,i)=><rect key={i} className={s.bar} x={212+i*16} y={228-height} width="9" height={height} rx="2" stroke="none" fill="currentColor" style={{animationDelay:i*.09+'s'}}/>)}
            </>}
          </g>
        </g>)}
      </> : index===1 ? <>
        <path d="M64 160H396" opacity=".3" strokeWidth="18"/>
        <path className={s.flow} d="M64 160H396" strokeWidth="4"/>
        <rect x="24" y="137" width="65" height="43" rx="5" fill="#052423"/><path d="M16 187h82"/>
        {[130,155,180].map(y=><g key={y}><rect x="367" y={y} width="67" height="20" rx="4" fill="#052423"/><circle cx="378" cy={y+10} r="2"/></g>)}
        <path className={s.draw} d="M230 48L141 85V151Q141 224 230 272Q319 224 319 151V85Z" fill="url(#slab)" strokeWidth="3"/>
        <g className={s.layer}><path d="M203 145v-20a27 27 0 0 1 54 0v20" strokeWidth="8"/>
        <rect x="186" y="142" width="88" height="63" rx="9" fill="#021a1e"/>
        <path d="M230 168v14" strokeWidth="8"/></g>
      </> : <>
        <path d="M26 231L131 173 208 205 350 130 438 173 308 267 204 246 97 293Z" fill="url(#slab)"/>
        <path d="M82 245l56-34 88 12 48-28 46 9 46-38" strokeWidth="5" className={s.draw}/>
        <g className={s.layer}><path d="M366 166q-37-42-37-67a37 37 0 1 1 74 0q0 25-37 67Z" fill="#17341e"/><circle cx="366" cy="99" r="12" fill="currentColor"/></g>
        <g transform="translate(103 105) rotate(-20)"><rect x="-50" y="-50" width="100" height="100" rx="8" fill="url(#slab)"/>
        {[-33,-16,0,16,33].map(x=><path key={x} d={`M${x} -60v10m0 100v10M-60 ${x}h10m100 0h10`} strokeWidth="5"/>)}
        <text textAnchor="middle" y="6" fontSize="18" fill="currentColor" stroke="none" fontFamily="monospace">ESP32</text></g>
        <path className={s.flow} d="M180 113Q248 35 315 95" strokeWidth="3"/>
      </>}
    </g>
  </svg>
}

export default function About(){
  const [index,setIndex]=useState(0)
  const field=fields[index]
  return <section id="about" aria-labelledby="about-title">
    <div className={`container ${s.wrap}`} style={{'--tone':field.color} as CSSProperties}>
      <div className={s.intro}>
        <span className="section-label">01. About me</span>
        <h2 id="about-title">What I <span>work on.</span></h2>
        <p>I study cybersecurity at SLIIT in Sri Lanka and build software for the web and connected devices. I’m open to freelance projects.</p>
      </div>
      <div className={s.choices} role="group" aria-label="Explore my work">
        {fields.map((item,i)=><button type="button" key={item.name} aria-pressed={index===i} onClick={()=>setIndex(i)}>
          <small>0{i+1}</small>{item.name}<span aria-hidden="true">{index===i?'→':'↗'}</span>
        </button>)}
      </div>
      <div className={s.visual} aria-live="polite">
        <div key={index}>
          <Illustration index={index}/>
          <div className={s.caption}>{field.caption}</div>
          <p>{field.text}</p>
        </div>
      </div>
    </div>
  </section>
}
