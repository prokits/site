import { useEffect } from 'react'
import { loadKit } from '@/kit.ts'
import { Nav } from '@/sections/Nav.tsx'
import { Closing } from '@/sections/Closing.tsx'
import { AcademyHero } from '@/sections/academy/Hero.tsx'
import { Programmes } from '@/sections/academy/Programmes.tsx'
import { With } from '@/sections/academy/With.tsx'
import { Questions } from '@/sections/academy/Questions.tsx'

export default function AcademyPage() {
  useEffect(() => {
    loadKit('academy')
  }, [])

  return (
    <>
      <Nav page="academy" />
      <main id="top">
        <AcademyHero />
        <Programmes />
        <With />
        <Questions />
      </main>
      <Closing
        page="academy"
        h2="Plan Your Next Practical"
        line="Tell us what you want students to be able to do by the end of the course."
      />
    </>
  )
}
