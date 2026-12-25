"use client";

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { LazyMotion, domAnimation } from 'framer-motion'
import { useAnimatedTitle } from '../hooks/useAnimatedTitle'

// Critical above-fold components — loaded eagerly
import Navbar        from '../components/layout/Navbar'
import Hero          from '../components/sections/Hero'
import TerminalBg    from '../components/ui/TerminalBg'
import CursorGlow    from '../components/ui/CursorGlow'
import ScrollProgress from '../components/ui/ScrollProgress'
import FloatingEmojis from '../components/ui/FloatingEmojis'

// Below-fold sections — lazy loaded for faster initial paint
const About        = dynamic(() => import('../components/sections/About'), { ssr: true })
const TechStack    = dynamic(() => import('../components/sections/TechStack'), { ssr: true })
const Projects     = dynamic(() => import('../components/sections/Projects'), { ssr: true })
const Playlist     = dynamic(() => import('../components/sections/Playlist'), { ssr: true })
const Social       = dynamic(() => import('../components/sections/Social'), { ssr: true })
const Contact      = dynamic(() => import('../components/sections/Contact'), { ssr: true })
const Footer       = dynamic(() => import('../components/layout/Footer'), { ssr: true })

export default function Home() {
  useAnimatedTitle()

  return (
    <LazyMotion features={domAnimation} strict>
      {/* Skip link */}
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Always-visible layers */}
      <TerminalBg />
      <FloatingEmojis />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      {/* Page content — below-fold sections are lazy loaded */}
      <main id="main">
        <Hero />
        <Suspense fallback={null}>
          <About />
          <TechStack />
          <Projects />
          <Playlist />
          <Social />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}><Footer /></Suspense>
    </LazyMotion>
  )
}
