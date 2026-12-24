'use client'
import {useEffect} from 'react'
export default function Experience(){
 useEffect(()=>{
   // Only mount after hydration. The runtime is a singleton on the single-page export.
   let active=true
   const frame=requestAnimationFrame(()=>{if(active) void import('./interactions.js')})
   return ()=>{active=false;cancelAnimationFrame(frame)}
 },[])
 return null
}
