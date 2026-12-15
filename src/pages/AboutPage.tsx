import { useEffect } from 'react'
import { loadKit } from '@/kit.ts'
import { Nav } from '@/sections/Nav.tsx'
import { Closing } from '@/sections/Closing.tsx'
import { AboutOpener } from '@/sections/about/Opener.tsx'
import { Statement } from '@/sections/about/Statement.tsx'
import { Reasons } from '@/sections/about/Reasons.tsx'
import { Origins } from '@/sections/about/Origins.tsx'
import { Practicals } from '@/sections/about/Practicals.tsx'
import { Rollout } from '@/sections/about/Rollout.tsx'
import { Hiring } from '@/sections/about/Hiring.tsx'

// /about/ (copy: .taste-skill/copy-about.md): who Prokits is and how it sets up a lab. It opens on the
// black first screen the product pages share, says why the company exists, the three reasons a lab
// goes unused and what answers each, where the team comes from (on black again), the idea behind every
// practical and the eight weeks to the first one, then a pointer to Careers.
export default function AboutPage() {
  useEffect(() => {
    loadKit('about')
  }, [])

  return (
    <>
      <Nav page="about" />
      <main id="top" className="co ab">
        <AboutOpener />
        <Statement />
        <Reasons />
        <Origins />
        <Practicals />
        <Rollout />
        <Hiring />
      </main>
      <Closing
        page="about"
        h2="Tell Us What You Teach"
        line="We can start with a one-day workshop for one section, on our equipment."
      />
    </>
  )
}
