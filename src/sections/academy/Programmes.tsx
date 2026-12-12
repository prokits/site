type Chapter = {
  title: string
  body: string
  file: string
  alt: string
  pos: string
}

const CHAPTERS: Chapter[] = [
  {
    title: 'AI and robotics workshops',
    body: 'Each workshop focuses on one task, such as programming a robotic arm to move a block.',
    file: 'ac-workshops',
    alt: 'Two people in aprons at a bench test a computer motherboard with a meter.',
    pos: '50% 6%',
  },
  {
    title: 'Faculty development programmes',
    body: 'Faculty work through lab exercises on the same equipment they’ll use when teaching a class.',
    file: 'ac-faculty',
    alt: 'A man presents beside a wall screen to adults seated at tables with laptops in a training room.',
    pos: '50% 45%',
  },
  {
    title: 'Industry bootcamps',
    body: 'In a pick-and-place exercise, students adjust the arm’s path until it puts the part in the same spot on every run.',
    file: 'ac-bootcamps',
    alt: 'Three engineers lean over a laptop inside a test rig.',
    pos: '50% 28%',
  },
  {
    title: 'Semester courses',
    body: 'Students return to the same problem over several practicals. They can change one setting at a time and compare each run with their earlier results.',
    file: 'ac-semester',
    alt: 'A lecturer talks with students seated at long desks in a lecture hall.',
    pos: '90% 100%',
  },
  {
    title: 'Student projects',
    body: 'Teams build and test a prototype. A group working on a line follower might adjust its sensors until it handles a bend.',
    file: 'ac-projects',
    alt: 'Two people in safety glasses build a small robot, one of them with a screwdriver.',
    pos: '95% 30%',
  },
]

export function Programmes() {
  return (
    <section className="section detail-list" id="programmes" aria-labelledby="programmes-h">
      <div className="wrap">
        <h2 id="programmes-h">Programme formats</h2>
        <ul>
          {CHAPTERS.map(({ file, title, body, pos, alt }) => (
            <li id={file} key={file}>
              <div className="detail-photo">
                <img src={`/media/${file}.webp`} alt={alt} loading="lazy" width={2400} height={1600}
                  sizes="(max-width: 720px) 100vw, 35vw" style={{ objectPosition: pos }}
                  srcSet={`/media/${file}-1200.webp 1200w, /media/${file}.webp 2400w`} />
              </div>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
