"use client"
import { useEffect, useRef, useState } from 'react'
import styles from './Hardware.module.css'

const parts = [
  ['NEO-M8N', 'The GPS receiver calculates the bus’s position and speed from satellite signals.'],
  ['ESP32-C3', 'The controller reads the GPS data and sends updates over the bus’s Wi-Fi.'],
  ['Carrier PCB', 'The board holds both modules and connects their power and serial data lines.']
]
const pins = Array.from({length:8},(_,i)=>i*14-49)
const iso = 'matrix(.91 .36 -.75 .5 0 0)'

function Board({w,h,color}:{w:number;h:number;color:string}) {
  return <>
    {[10,5,0].map(d=><rect key={d} x={-w/2} y={-h/2+d} width={w} height={h} rx="9" fill={d?'#031d1c':color} stroke={d?'#126053':'#70e8c5'} strokeWidth="1.4"/>)}
    <rect x={-w/2+6} y={-h/2+6} width={w-12} height={h-12} rx="6" fill="none" stroke="#b4fce2" opacity=".36"/>
  </>
}

function Assembly(){
  return <svg viewBox="0 0 600 500" className={styles.art} aria-label="Concept illustration of TrackerOS hardware" role="img">
    <defs>
      <linearGradient id="aluminium" x2="1" y2="1"><stop stopColor="#ffffef"/><stop offset=".52" stopColor="#869ca6"/><stop offset="1" stopColor="#e4eef3"/></linearGradient>
      <linearGradient id="goldPin"><stop stopColor="#976227"/><stop offset=".45" stopColor="#ffed9a"/><stop offset="1" stopColor="#c49239"/></linearGradient>
      <pattern id="meshPCB" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform={iso}><path d="M0 44V0H44" fill="none" stroke="#44edbc" opacity=".25"/></pattern>
    </defs>
    <ellipse cx="300" cy="378" rx="288" ry="107" fill="url(#meshPCB)"/>
    <g data-base="">
      <g transform={iso}>
        <Board w={340} h={188} color="#086248"/>
        {[0,1,2,3,4,5,6,7].map(i=><path key={i} d={`M-130 ${i*15-54}H${-50+i*5}l28 -28H135`} fill="none" stroke={i%2?'#39b294':'#9ddb89'} strokeWidth="2"/>)}
        {[-148,148].map(x=>[-74,74].map(y=><circle key={x+':'+y} cx={x} cy={y} r="8" stroke="url(#goldPin)" strokeWidth="5" fill="#001913"/>))}
        {[-128,-36,44,132].map(x=><g key={x}>
          <rect x={x-7} y="-60" width="14" height="119" rx="3" fill="#061318" stroke="#79a388"/>
          {pins.map(y=><rect key={y} x={x-3} y={y-3} width="6" height="6" fill="#000" stroke="#eabd6d"/>)}
        </g>)}
        <text x="-117" y="83" fontFamily="monospace" fontSize="14" fill="#d5ffea">TRACKER OS   /   CARRIER</text>
        {[-12,8,28].map(x=><g key={x}><rect x={x} y="30" width="11" height="25" fill="#bbc9c5"/><rect x={x} y="35" width="11" height="15" fill="#14181b"/></g>)}
      </g>
    </g>
    <g data-guides="" stroke="#69fcd5" strokeDasharray="4 6" fill="none"><path/><path/></g>
    <g data-chip="">
      {[-46,46].map(x=>pins.map(y=><path key={x+':'+y} d={`M${x*.91-y*.75} ${x*.36+y*.5+6}v24`} stroke="#e6bb71" strokeWidth="4"/>))}
      <g transform={iso}>
        <Board w={111} h={146} color="#102633"/>
        {[-46,46].map(x=>pins.map(y=><circle key={x+':'+y} cx={x} cy={y} r="4" stroke="#edbe6d" strokeWidth="2" fill="#232d32"/>))}
        <rect x="-26" y="-31" width="52" height="52" rx="4" fill="#05080d" stroke="#98b2b7"/>
        {pins.map(y=><path key={y} d={`M-32 ${y*.42-5}h6m52 0h6`} stroke="silver" strokeWidth="3"/>)}
        <text x="0" y="0" textAnchor="middle" fill="white" fontSize="12" fontFamily="monospace">C3</text>
        <rect x="-23" y="47" width="46" height="31" rx="5" fill="url(#aluminium)"/>
        <rect x="-20" y="72" width="40" height="9" rx="4" fill="#00181b" stroke="silver" strokeWidth="3"/>
        <rect x="-21" y="-65" width="42" height="16" fill="#cd5040" stroke="#edbd72" strokeWidth="3"/>
        <circle cy="34" r="4" fill="#33ffd0"/>
      </g>
    </g>
    <g data-gps="">
      <g transform={iso}>
        <Board w={136} h={132} color="#0a5177"/>
        {[-54,54].map(x=>[-52,52].map(y=><circle key={x+':'+y} cx={x} cy={y} r="5" fill="#082837" stroke="#efcd82" strokeWidth="3"/>))}
        <rect x="-42" y="-46" width="84" height="83" rx="4" fill="url(#aluminium)" stroke="#e1e7e9"/>
        <rect x="-36" y="-40" width="72" height="68" rx="2" fill="#e7ede5"/>
        <text x="0" y="-9" textAnchor="middle" fill="#0c3346" fontSize="13" fontWeight="bold">NEO-M8N</text>
        {pins.map((x,i)=><rect key={i} x={x*.65} y="1" width={i%3+2} height="13" fill="#233339"/>)}
        {[-24,-8,8,24].map(x=><rect key={x} x={x-5} y="48" width="10" height="10" fill="url(#goldPin)"/>)}
        <circle cx="54" cy="-19" r="8" stroke="#ffcf6b" strokeWidth="4" fill="#102836"/>
      </g>
    </g>
    <g data-labels="" fontFamily="monospace" fontSize="18" fill="#b6ffeb">
      <path d="M323 88H220L196 64H71M121 146L100 125H32M483 385L516 356H587" fill="none" stroke="#49e7bd"/>
      <text x="71" y="54">01 GPS</text><text x="32" y="115">02 MCU</text><text x="514" y="346">03 PCB</text>
    </g>
  </svg>
}

export default function Hardware(){
  const ref=useRef<HTMLDivElement>(null)
  const [step,setStep]=useState(0)
  const [manual,setManual]=useState<number|null>(null)
  useEffect(()=>{
    const host=ref.current!
    const base=host.querySelector('[data-base]')!
    const gps=host.querySelector('[data-gps]')!
    const chip=host.querySelector('[data-chip]')!
    const guides=host.querySelector('[data-guides]')!
    const labels=host.querySelector('[data-labels]')!
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px)')
    const clamp=(v:number)=>Math.min(1,Math.max(0,v))
    function update(){
      const rect=host.getBoundingClientRect()
      const p=reduce.matches?1:clamp(-rect.top/Math.max(1,rect.height-window.innerHeight))
      const a=clamp(p*2.7), b=clamp((p-.28)*2.5), c=clamp((p-.59)*3.1)
      const y=261+60*a+44*c
      const gx=380+33*a, gy=261-155*a
      const cx=225-46*b, cy=202+14*a-16*b
      base.setAttribute('transform', 'translate(300 '+y+')')
      gps.setAttribute('transform', 'translate('+gx+' '+gy+')')
      chip.setAttribute('transform', 'translate('+cx+' '+cy+')')
      guides.children[0].setAttribute('d','M380 '+(y+31)+'L'+gx+' '+gy)
      guides.children[1].setAttribute('d','M225 '+(y-30)+'L'+cx+' '+cy)
      guides.setAttribute('opacity', String(a*.72))
      labels.setAttribute('opacity', String(b))
      const index=p<.34?0:p<.68?1:2
      setStep(reduce.matches?0:index)
      const selected=manual??(reduce.matches?0:index)
      ;[gps,chip,base].forEach((node,i)=>node.setAttribute('opacity',String(p<.2||selected===-1||i===selected?1:.62)))
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    reduce.addEventListener('change',update)
    return ()=>{
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
      reduce.removeEventListener('change',update)
    }
  },[manual])

  return <div className={styles.track} ref={ref} id="hardware">
    <div className={`container ${styles.sticky}`}>
      <div className={styles.title}>
        <span className="section-label">TrackerOS / Hardware</span>
        <h3 className="section-heading">Inside the <span className="hl">tracker</span></h3>
      </div>
      <div className={styles.drawing}><Assembly/><small>Concept illustration · Not to scale</small></div>
      <div className={styles.parts}>
        {parts.map(([name,body],i)=><button key={name} type="button" aria-pressed={(manual??step)===i} onClick={()=>{
          if(window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px)').matches){ setManual(i);return }
          const host=ref.current!
          window.scrollTo({top:window.scrollY+host.getBoundingClientRect().top+[.26,.59,.95][i]*(host.offsetHeight-window.innerHeight),behavior:'smooth'})
        }}>
          <strong>0{i+1} / {name}</strong>
          <span>{body}</span>
        </button>)}
        <small className={styles.hint}>↓ Scroll to separate the parts</small>
      </div>
    </div>
  </div>
}
