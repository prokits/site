import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { vars } from '@/lib/utils'

// The five formats, each with the photograph the Academy page shows beside it. `at` is where that
// photograph is cut in the tall frame here.
const formats = [
  { id: 'workshops', label: 'AI and Robotics Workshops', at: '62% 50%', alt: 'Two students test a circuit board at a workbench.' },
  { id: 'faculty', label: 'Faculty Development', at: '46% 50%', alt: 'A trainer presents to faculty seated around a table.' },
  { id: 'bootcamps', label: 'Industry Bootcamps', at: '44% 50%', alt: 'Three engineers look at a laptop beside a test rig.' },
  { id: 'semester', label: 'Semester Courses', at: '50% 50%', alt: 'Students work at their desks during a lecture.' },
  { id: 'projects', label: 'Student Projects', at: '65% 50%', alt: 'Two people fit parts to a small robot at a workbench.' },
]

// Where the list is a column beside the photograph (home.css), a row under the pointer or focus shows
// its own photograph. Only the first is fetched with the page: the other four load when the list is
// first used, and each takes its place once it has loaded, so the frame never shows a blank.
export function Academy() {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [warm, setWarm] = useState(false)
  const [ready, setReady] = useState([0])
  const pick = (i: number) => {
    if (!matchMedia('(hover: hover) and (min-width: 851px)').matches) return
    setWarm(true)
    setActive(i)
    if (ready.includes(i)) setShown(i)
  }
  const loaded = (i: number) => {
    setReady(all => (all.includes(i) ? all : [...all, i]))
    if (i === active) setShown(i)
  }
  return (
    <section className="section" id="academy" aria-labelledby="academy-h">
      <div className="wrap">
        <div className="academy-intro">
          <h2 id="academy-h">Prokits Academy</h2>
          <p className="home-lead">
            Run a workshop on a single task, like programming a robotic arm, or plan a full semester of practicals. Faculty training covers the equipment you’ll use in class.
          </p>
          <ul>
            {formats.map(({ id, label }, i) => (
              <li key={id}>
                <a href={`/academy/#ac-${id}`} data-preview={active === i}
                  onFocus={() => pick(i)} onPointerEnter={() => pick(i)}>
                  {label}<ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.65} />
                </a>
              </li>
            ))}
          </ul>
          <a className="link" href="/academy/">Visit the Academy</a>
        </div>
        <div className="academy-photo">
          {formats.map(({ id, at, alt }, i) => (i === 0 || warm) && (
            <img key={id} src={`/media/ac-${id}-1200.webp`} loading={i === 0 ? 'lazy' : undefined} alt={alt}
              aria-hidden={shown !== i} className={shown === i ? 'is-active' : undefined}
              style={vars({ '--at': at })} onLoad={() => loaded(i)}
              srcSet={`/media/ac-${id}-1200.webp 1200w, /media/ac-${id}.webp 2400w`}
              sizes="(max-width: 850px) 100vw, 55vw" width={2400} height={1600} />
          ))}
        </div>
      </div>
    </section>
  )
}
