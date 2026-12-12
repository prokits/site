import { Faq } from '@/sections/shared/Faq.tsx'
import { demoHref } from '@/site.ts'

const ITEMS = [
  {
    q: 'Should we choose an arm or a development kit?',
    a: 'Choose a preassembled arm for programming exercises. Pick a kit if students will also assemble and wire the robot.',
  },
  {
    q: 'Can we equip an entire lab through Prokits?',
    a: 'Yes. If you’re planning a new lab, use the station calculator to estimate quantities. If you’re updating a lab, tell us which equipment you want to keep.',
  },
  {
    q: 'How can we check which stations need attention?',
    a: 'The Prokits platform shows the status of each station and the group using it during a session.',
  },
  {
    q: 'Can faculty train on the equipment?',
    a: 'Yes. Prokits Academy runs faculty development programmes on the same hardware students use.',
  },
  {
    q: 'How do we get a quote or see a demo?',
    a: 'Name the equipment you’d like to see in your demo request. For a quote, include quantities if you know them.',
  },
]

export function Questions() {
  return (
    <Faq
      id="questions"
      h2="Hardware questions"
      line="Tell us what your students will build and how many groups will share the lab."
      linkLabel="Ask a question"
      linkHref={demoHref('hardware')}
      items={ITEMS}
    />
  )
}
