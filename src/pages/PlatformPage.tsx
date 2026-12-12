import { useEffect } from 'react'
import { loadKit } from '@/kit.ts'
import { Nav } from '@/sections/Nav.tsx'
import { Closing } from '@/sections/Closing.tsx'
import { PlatformHero } from '@/sections/platform/Hero.tsx'
import { Session } from '@/sections/platform/Session.tsx'
import { Modules } from '@/sections/platform/Modules.tsx'
import { Roles } from '@/sections/platform/Roles.tsx'
import { With } from '@/sections/platform/With.tsx'
import { Questions } from '@/sections/platform/Questions.tsx'

export default function PlatformPage() {
  useEffect(() => {
    loadKit('platform')
  }, [])

  return (
    <>
      <Nav page="platform" />
      <main id="top">
        <PlatformHero />
        <Session />
        <Modules />
        <Roles />
        <With />
        <Questions />
      </main>
      <Closing page="platform" h2="See how a class runs in Prokits" line="Choose a part of the session you’d like to see, from the first booking to the marked report." />
    </>
  )
}
