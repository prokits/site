type Line = { title: string; body: string; photo: string; pos: string; alt: string }

const LINES: Line[] = [
  {
    title: 'Preassembled robotic arms',
    body: 'Students start by programming the arm to grip a block, lift it and set it down on a target.',
    photo: 'hw-arms',
    pos: '50% 50%',
    alt: 'A black robot arm with a silver two-finger gripper against a black backdrop.',
  },
  {
    title: 'Robotics development kits',
    body: 'Students build a line-following robot, then adjust its sensors until it can follow the line around a bend.',
    photo: 'hw-kits',
    pos: '50% 50%',
    alt: 'Two hands assembling a small mechanism of perforated metal parts and green gears on a bench.',
  },
  {
    title: 'Edge AI kits',
    body: 'The board runs the vision model locally. Students can point a camera at the same part under different lighting and compare the results.',
    photo: 'hw-edge',
    pos: '40% 50%',
    alt: 'A small microcontroller board leaning on a block of wood on a dark bench, a screwdriver behind it.',
  },
  {
    title: 'Benches and lab equipment',
    body: 'Prokits supplies benches, arms and kits for new labs and for departments replacing older equipment.',
    photo: 'hw-lab',
    pos: '60% 50%',
    alt: 'A lab bench with an oscilloscope showing a trace, a signal generator and power supplies, with people out of focus behind.',
  },
]

export function Lines() {
  return (
    <section className="section detail-list" id="lines" aria-labelledby="lines-h">
      <div className="wrap">
        <h2 id="lines-h">Lab equipment</h2>
        <ul>
          {LINES.map(({ photo, title, body, pos, alt }) => (
            <li id={photo} key={photo}>
              <div className="detail-photo">
                <img src={`/media/${photo}.webp`} alt={alt} loading="lazy" width={1600} height={1200}
                  sizes="(max-width: 720px) 100vw, 50vw" style={{ objectPosition: pos }}
                  srcSet={`/media/${photo}-800.webp 800w, /media/${photo}.webp 1600w`} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
