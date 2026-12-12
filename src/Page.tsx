import { useEffect } from 'react'
import { loadKit } from './kit.ts'
import { Nav } from './sections/Nav.tsx'
import { Hero } from './sections/Hero.tsx'
import { Hardware } from './sections/Hardware.tsx'
import { Academy } from './sections/Academy.tsx'
import { Platform } from './sections/Platform.tsx'
import { Reading } from './sections/Reading.tsx'
import { Subjects } from './sections/Subjects.tsx'
import { Demo } from './sections/Demo.tsx'
import { Closing } from './sections/Closing.tsx'

export default function Page() {
  useEffect(() => {
    loadKit('home')
  }, [])

  return (
    <>
      <Nav page="home" />
      <main id="top" className="home">
        <Hero />
        <Hardware />
        <Academy />
        <Platform />
        <Subjects />
        <Reading />
        <Demo />
      </main>
      <Closing page="home" />
    </>
  )
}
