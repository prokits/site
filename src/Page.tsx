import { useEffect } from 'react'
import { loadKit } from './kit.ts'
import { Nav } from './sections/Nav.tsx'
import { Hero } from './sections/Hero.tsx'
import { System } from './sections/System.tsx'
import { Hardware } from './sections/Hardware.tsx'
import { Academy } from './sections/Academy.tsx'
import { Platform } from './sections/Platform.tsx'
import { Statement } from './sections/Statement.tsx'
import { Subjects } from './sections/Subjects.tsx'
import { Demo } from './sections/Demo.tsx'
import { Closing } from './sections/Closing.tsx'

// The whole page. It holds no state: once it has committed, the kit's scripts take over the parts
// they animate (the nav sheet, the entrance, the fragments, the scene, the moments, the form), and
// React never renders these subtrees again.
export default function Page() {
  useEffect(() => {
    loadKit()
  }, [])

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <System />
        <Hardware />
        <Academy />
        <Platform />
        <Statement />
        <Subjects />
        <Demo />
      </main>
      <Closing />
    </>
  )
}
