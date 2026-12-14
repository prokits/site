import { useEffect } from 'react'
import { loadKit } from '@/kit.ts'
import { Nav } from '@/sections/Nav.tsx'
import { Closing } from '@/sections/Closing.tsx'
import { HardwareHero } from '@/sections/hardware/Hero.tsx'
import { Lines } from '@/sections/hardware/Lines.tsx'
import { Lab } from '@/sections/hardware/Lab.tsx'
import { With } from '@/sections/hardware/With.tsx'
import { Questions } from '@/sections/hardware/Questions.tsx'

export default function HardwarePage() {
  useEffect(() => {
    loadKit('hardware')
  }, [])

  return (
    <>
      <Nav page="hardware" />
      <main id="top">
        <HardwareHero />
        <Lines />
        <Lab />
        <With />
        <Questions />
      </main>
      <Closing page="hardware" h2="See the Equipment in Use" line="Tell us which arm or kit you’d like to see in the demo." />
    </>
  )
}
