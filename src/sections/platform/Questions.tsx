import { Faq } from '@/sections/shared/Faq.tsx'
import { demoHref } from '@/site.ts'

const ITEMS = [
  {
    q: 'Can we see who is using each station?',
    a: 'Yes. The session view pairs each group with its station and shows the status of the equipment.',
  },
  {
    q: 'Does the platform monitor Prokits hardware?',
    a: 'Yes. On a robotic arm, the lab in-charge can check whether the gripper closed or the camera is connected.',
  },
  {
    q: 'How do students submit their work?',
    a: 'Students hand in a lab report with supporting files, such as a video of the exercise. Faculty can review both when marking.',
  },
  {
    q: 'What can a head of department review?',
    a: 'The dashboard summarises lab sessions, equipment issues and assessment results for the department.',
  },
  {
    q: 'How do we request pricing?',
    a: 'Ask for a quote in your demo request. Include the number of labs and stations your department manages.',
  },
]

export function Questions() {
  return (
    <Faq
      id="questions"
      h2="Platform Questions"
      line="Tell us how you run your practicals and which part you’d like to see in a demo."
      linkLabel="Ask a Question"
      linkHref={demoHref('platform')}
      items={ITEMS}
    />
  )
}
