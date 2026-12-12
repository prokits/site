import { ArrowUpRight } from 'lucide-react'

const formats = [
  ['workshops', 'AI and robotics workshops'],
  ['faculty', 'Faculty development'],
  ['bootcamps', 'Industry bootcamps'],
  ['semester', 'Semester courses'],
  ['projects', 'Student projects'],
]

export function Academy() {
  return (
    <section className="section" id="academy" aria-labelledby="academy-h">
      <div className="wrap">
        <div className="academy-intro">
          <h2 id="academy-h">Prokits Academy</h2>
          <p className="home-lead">
            Run a workshop on a single task, like programming a robotic arm, or plan a full semester of practicals. Faculty training covers the equipment you’ll use in class.
          </p>
          <ul>
            {formats.map(([id, label]) => (
              <li key={id}>
                <a href={`/academy/#ac-${id}`}>{label}<ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.65} /></a>
              </li>
            ))}
          </ul>
          <a className="link" href="/academy/">Visit the Academy</a>
        </div>
        <div className="academy-photo" data-moment="picture-develops">
          <img src="/media/ac-projects.webp" loading="lazy" alt="Two people fit parts to a small robot at a workbench."
            srcSet="/media/ac-projects-1200.webp 1200w, /media/ac-projects.webp 2400w"
            sizes="(max-width: 800px) 100vw, 55vw" width={2400} height={1600} />
        </div>
      </div>
    </section>
  )
}
