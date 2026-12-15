import { Arrow } from '@/components/Arrow'
import { careersMail } from './mail.ts'

type Team = { name: string; product?: string; work: string; have: string[] }

// The five teams every hire joins one of. A row a team: what it works on, what someone in it might have
// done, and an open application by email with the team in its subject. The whole row is the link.
const TEAMS: Team[] = [
  {
    name: 'Robotics and Embedded Engineering',
    work: 'Making the arms, development kits and edge AI kits do what a practical needs, such as tuning a joint until it stops overshooting or counting parts with a light sensor.',
    have: ['Written C for a Pico or similar board', 'Built and debugged a robot', 'Tuned a PID loop on real hardware'],
  },
  {
    name: 'Curriculum and Teaching',
    product: 'Academy',
    work: 'Writing practicals from industry jobs, with a brief and marking criteria, then teaching them to lecturers in a faculty development programme or to students in a workshop.',
    have: ['Taught a lab section or run a workshop', 'Written a lab manual or lesson plan'],
  },
  {
    name: 'Software',
    product: 'Platform',
    work: 'The lab software: coursework, bookings and assessment, plus the alert that tells a lab in-charge a station has gone offline or a gripper has failed.',
    have: ['Built a web app that other people use', 'Written software that talks to hardware'],
  },
  {
    name: 'Lab Installation and Support',
    work: 'Setting up benches and testing every station before the faculty train on it, then bringing a station back when it goes offline.',
    have: ['Worked as a lab technician or field engineer', 'Talked someone through a fix over the phone'],
  },
  {
    name: 'Partnerships with Institutions',
    work: 'Working with principals, deans and heads of department from the first call: visiting the room, reading the syllabus and sizing a lab for their largest class.',
    have: ['Sold equipment or software to colleges or schools', 'Seen how a college decides what to buy'],
  },
]

export function Teams() {
  return (
    <section className="cr-teams" id="teams" aria-labelledby="teams-h">
      <div className="wrap">
        <div className="co-head co-head--split">
          <h2 id="teams-h">Where You Could Fit</h2>
          <p>There are no listed openings today. These are the teams at Prokits, and anyone we hire joins one of them.</p>
        </div>
        <ul className="cr-teams__list">
          {TEAMS.map((t) => (
            <li key={t.name} className="cr-team">
              <div className="cr-team__main">
                <h3 className="cr-team__name">
                  {t.name}
                  {t.product ? <span className="cr-team__product">{t.product}</span> : null}
                </h3>
                <p className="cr-team__work">{t.work}</p>
              </div>
              <div className="cr-team__have">
                <p className="cr-team__k">You might have</p>
                <ul>
                  {t.have.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <a className="cr-team__apply" href={careersMail(`Open application: ${t.name}`)}>
                Apply<span className="sr-only"> to {t.name}</span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
