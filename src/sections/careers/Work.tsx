import { Arrow } from '@/components/Arrow'

type Principle = { title: string; body: string; link?: { label: string; href: string } }

// What the work is like: the heading held at the left while four principles run down the right, each
// numbered. Every one is something that happens in the eight weeks of a lab (the About page's chart).
const PRINCIPLES: Principle[] = [
  {
    title: 'We Stay for the First Practical',
    body: 'When a lab opens, someone from Prokits is in the room for the first practical. You see where students get stuck and which station won’t boot, and you fix both.',
  },
  {
    title: 'You Own the Whole Problem',
    body: 'Prokits is a small team, so there’s no other department to hand a problem to. If a gripper fails in a college lab, you find out why, at the bench and in the code.',
  },
  {
    title: 'Every Practical Starts with a Job',
    body: 'A robot moving parts between stations becomes “program an arm to move three blocks and record the run”. You write it knowing how the job is done and how a lecturer will teach it.',
  },
  {
    title: 'We Write in Public',
    body: 'We publish technical articles, such as UART versus SPI and PID tuning, with C code for the Raspberry Pi Pico. If you like explaining how a quadrature encoder works, you’ll have somewhere to publish it.',
    link: { label: 'Read the Articles', href: '/articles/' },
  },
]

export function Work() {
  return (
    <section className="cr-work" aria-labelledby="work-h">
      <div className="wrap grid">
        <div className="cr-work__head">
          <h2 id="work-h">What the Work Is Like</h2>
          <p>A lab goes from first call to first practical in about eight weeks. This is the work in between.</p>
        </div>
        <ol className="cr-work__list">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="cr-principle">
              <span className="co-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                {p.link ? (
                  <a className="cr-principle__link" href={p.link.href}>
                    {p.link.label}
                    <Arrow />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
