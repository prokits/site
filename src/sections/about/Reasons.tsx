import { Arrow } from '@/components/Arrow'

type Reason = { problem: string; why: string; part: string; href: string; answer: string }

// Three reasons a lab goes unused (the deck's slide 05), each beside the part of Prokits that answers
// it. The answer's name links to where that part is described.
const REASONS: Reason[] = [
  {
    problem: 'Nobody Was Trained on It',
    why: 'The supplier installs the equipment and leaves the faculty a manual.',
    part: 'Academy',
    href: '/academy/',
    answer: 'Faculty work through every practical on the same equipment before they teach it to a class.',
  },
  {
    problem: 'No Practical Uses It',
    why: 'The syllabus names the experiment, but nobody has written it for this equipment.',
    part: 'Practicals',
    href: '/#subjects',
    answer: 'We read your syllabus and write its practicals for the equipment on your benches.',
  },
  {
    problem: 'Nobody Knows What Works',
    why: 'A gripper fails in week three, and the station stays off for the rest of the term.',
    part: 'Platform',
    href: '/platform/',
    answer: 'The lab in-charge sees when a gripper fails to close, and the department sees how often each class uses the lab.',
  },
]

export function Reasons() {
  return (
    <section className="ab-reasons" id="locked" aria-labelledby="locked-h">
      <div className="wrap">
        <div className="co-head co-head--split">
          <h2 id="locked-h">Why a New Lab Ends Up Locked</h2>
          <p>A lab with good equipment can still sit locked for one of three reasons, and we answer each one.</p>
        </div>
        <ol className="ab-reasons__list">
          {REASONS.map((r, i) => (
            <li key={r.part} className="ab-reason">
              <span className="co-num ab-reason__n">{String(i + 1).padStart(2, '0')}</span>
              <div className="ab-reason__problem">
                <h3>{r.problem}</h3>
                <p>{r.why}</p>
              </div>
              <span className="ab-reason__to" aria-hidden="true">
                <svg viewBox="0 0 9 9">
                  <path d="M0 4.5h8.2M4.6 1 8.1 4.5 4.6 8" />
                </svg>
              </span>
              <div className="ab-reason__answer">
                <a className="ab-reason__part" href={r.href}>
                  {r.part}
                  <Arrow />
                </a>
                <p>{r.answer}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
