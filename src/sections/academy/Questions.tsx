import { Faq } from '@/sections/shared/Faq.tsx'
import { demoHref } from '@/site.ts'

const ITEMS = [
  {
    q: 'Which format fits a single practical?',
    a: 'A workshop gives the class time to try a specific task on the hardware. For a series of practicals, consider a semester programme.',
  },
  {
    q: 'Can we train faculty before a course starts?',
    a: 'Faculty development programmes prepare instructors to teach on the equipment. Share your course start date so we can discuss timing.',
  },
  {
    q: 'What subjects does the Academy cover?',
    a: 'We cover seven areas, including robotics, machine learning, computer vision, embedded systems and industrial automation. Topics vary by programme.',
  },
  {
    q: 'What equipment will we need?',
    a: 'For an exercise in robot motion, you might use a preassembled arm. For a group build, you could use a development kit.',
  },
  {
    q: 'Can we compare programmes and prices?',
    a: 'Yes. Name the formats you’re considering in the demo request and ask for a quote for each.',
  },
]

export function Questions() {
  return (
    <Faq
      id="questions"
      h2="Programme questions"
      line="Include your subject, class size and preferred dates when you get in touch."
      linkLabel="Ask a question"
      linkHref={demoHref('academy')}
      items={ITEMS}
    />
  )
}
