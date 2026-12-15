import { useEffect } from 'react'
import { loadKit } from '@/kit.ts'
import { Nav } from '@/sections/Nav.tsx'
import { Closing } from '@/sections/Closing.tsx'
import { CareersHero } from '@/sections/careers/Hero.tsx'
import { Work } from '@/sections/careers/Work.tsx'
import { Roles } from '@/sections/careers/Roles.tsx'
import { Teams } from '@/sections/careers/Teams.tsx'
import { Hiring } from '@/sections/careers/Hiring.tsx'
import { careersMail } from '@/sections/careers/mail.ts'

// /careers/ (copy: .taste-skill/copy-careers.md): what the work is like, the open roles when there are
// any (src/sections/careers/roles.ts), the five teams with an open application to each, and how we
// hire. Everyone applies by email; the closing band writes to the careers address, not the demo form.
export default function CareersPage() {
  useEffect(() => {
    loadKit('careers')
  }, [])

  return (
    <>
      <Nav page="careers" />
      <main id="top" className="co cr">
        <CareersHero />
        <Work />
        <Roles />
        <Teams />
        <Hiring />
      </main>
      <Closing
        page="careers"
        h2="Help Us Open the Next Lab"
        line="Tell us what you’ve built or taught and which team you’d join. A short email is enough."
        action={{ label: 'Write to Us', href: careersMail() }}
      />
    </>
  )
}
