import type { Metadata } from 'next'
import './globals.css'
const base = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.arunod.us')
const title = 'Arunod Manohara — Web Developer & Cybersecurity Student'
const description = 'Explore TrackerOS, VPN automation and connected hardware projects by Arunod Manohara in Sri Lanka.'
const card = new URL('/v411/social.jpg',base).href
export const metadata:Metadata = {
 metadataBase:base,title,description,alternates:{canonical:base.href},
 openGraph:{title,description,url:base.href,type:'website',images:[{url:card,alt:'Arunod Manohara and his emerald AM monogram'}]},
 twitter:{card:'summary_large_image',title,description,images:[card]},
 icons:{icon:'/v411/am.svg'}
}
export const viewport={themeColor:'#001913'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>
}
