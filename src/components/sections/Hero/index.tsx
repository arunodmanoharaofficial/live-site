"use client"
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import s from './Hero.module.css'

const names = ['Knot','Horizon','Portrait']
const tau = Math.PI * 2

// A trefoil tube sampled in its local normal and binormal planes.
function trefoil(){
  const points:number[][]=[]
  for(let i=0;i<256;i++){
    const t=tau*i/256
    const a=2+Math.cos(3*t), b=-3*Math.sin(3*t)
    const dx=b*Math.cos(2*t)-2*a*Math.sin(2*t)
    const dy=b*Math.sin(2*t)+2*a*Math.cos(2*t)
    const dz=3*Math.cos(3*t)
    const l=Math.hypot(dx,dy,dz), q=Math.hypot(dx,dy)
    for(let j=0;j<38;j++){
      const u=tau*j/38, c=.64*Math.cos(u), d=.64*Math.sin(u)
      points.push([a*Math.cos(2*t)-dy*c/q-dx*dz*d/(q*l),a*Math.sin(2*t)+dx*c/q-dy*dz*d/(q*l),Math.sin(3*t)+q*d/l,j])
    }
  }
  return points
}

function Art({mode}:{mode:number}){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=ref.current!
    const ctx=canvas.getContext('2d')
    if(!ctx) return
    const pen=ctx
    const dots=mode===0?trefoil():[]
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let w=0,h=0,x=0,y=0,tx=0,ty=0,frame=0,last=0,visible=false
    function draw(now:number){
      frame=0
      if(!visible) return
      if(!reduced.matches) frame=requestAnimationFrame(draw)
      if(now-last<30 && now!==0) return
      last=now
      x+=(tx-x)*.08
      y+=(ty-y)*.08
      const t=reduced.matches?0:now/1000
      pen.clearRect(0,0,w,h)
      if(mode===0){
        const a=t*.19+x*.75+.2, b=.48+Math.sin(t*.4)*.22+y*.65
        const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b)
        const size=Math.min(w,h)/8
        pen.globalCompositeOperation='lighter'
        for(const [px,py,pz,j] of dots){
          const u=px*ca-py*sa,v=px*sa+py*ca
          const z=pz*cb+v*sb, k=size*12/(12-z)
          const r=(.019+.008*Math.cos(j*tau/38-t))*k
          pen.globalAlpha=Math.min(1,Math.max(.09,.52+z*.17))
          pen.fillStyle=j<14?'#2fffaf':j<26?'#00caff':'#aeffe0'
          pen.fillRect(w*.5+u*k,h*.5+(v*cb-pz*sb)*k,r,r)
        }
        pen.globalAlpha=1
      }else{
        const gradient=pen.createLinearGradient(0,0,w,0)
        gradient.addColorStop(0,'#11d1ff');gradient.addColorStop(.5,'#aeffcb');gradient.addColorStop(1,'#00ffbf')
        pen.strokeStyle=gradient
        for(let row=0;row<52;row++){
          const p=row/51
          pen.beginPath()
          for(let col=0;col<=130;col++){
            const u=col/130, v=u*8+x*.8
            const wave=Math.sin(v+t*.68+p*4)*.105+Math.cos(v*1.7-t*.53+p*2)*.06
            const height=.43+p*.5+wave+Math.sin(v*.65+2)*.18+y*.13
            pen.lineTo(u*w,height*h)
          }
          pen.globalAlpha=.62*(1-p)+.04
          pen.stroke()
        }
      }
    }
    function restart(){cancelAnimationFrame(frame);draw(0)}
    function resize(){
      w=canvas.clientWidth; h=canvas.clientHeight
      const ratio=Math.min(devicePixelRatio,2)
      canvas.width=w*ratio;canvas.height=h*ratio
      pen.setTransform(ratio,0,0,ratio,0,0);restart()
    }
    function move(e:PointerEvent){
      if(reduced.matches) return
      tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()})
    const bounds=new ResizeObserver(resize)
    bounds.observe(canvas);observer.observe(canvas)
    window.addEventListener('pointermove',move)
    reduced.addEventListener('change',restart)
    return ()=>{observer.disconnect();bounds.disconnect();cancelAnimationFrame(frame);window.removeEventListener('pointermove',move);reduced.removeEventListener('change',restart)}
  },[mode])
  return <canvas className={s.canvas} ref={ref} aria-hidden="true"/>
}

export default function Hero(){
  const [mode,setMode]=useState(0)
  useEffect(()=>{
    const read=()=>setMode(Math.max(0,names.indexOf(new URLSearchParams(location.search).get('hero')||'')))
    read()
    window.addEventListener('popstate',read)
    return ()=>window.removeEventListener('popstate',read)
  },[])
  return <section className={s.hero} id="home" data-mode={mode}>
    <div className={s.stage} key={mode}>
      <div className={s.copy}>
        <p className={s.kicker}>{['Available for freelance','Sri Lanka  /  SLIIT','Founder  /  GODSOFDATA'][mode]}</p>
        <h1>Arunod{' '}<span>Manohara{mode!==1 && '.'}</span></h1>
        <p className={s.role}>Web Developer <span>&amp;</span> Cybersecurity Student</p>
        <div className={s.links}>
          <a href="#projects">View projects ↗</a>
          <a href="#contact">Get in touch</a>
          <a href="https://arunod.us/resume.pdf" target="_blank" rel="noopener noreferrer">CV ↗</a>
        </div>
      </div>
      {mode===2?<div className={s.poster}>
        <div className={s.print}>
          <Image src="/profile.jpg" width={420} height={420} alt="Arunod Manohara"/>
          <div><b>AM</b><span>SRI LANKA</span></div>
        </div>
      </div>:<Art mode={mode}/>}
    </div>
    <div className={s.picker} role="group" aria-label="Choose hero concept">
      {names.map((name,i)=><button key={name} type="button" aria-pressed={i===mode} onClick={()=>{
        setMode(i)
        window.scrollTo({top:0,behavior:"instant"})
        const url=new URL(location.href)
        url.searchParams.set('hero',name)
        history.replaceState(history.state,'',url)
      }}>0{i+1} {name}</button>)}
    </div>
  </section>
}
