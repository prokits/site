import { useState } from 'react'
import { TAGS } from '@/articles/meta'
import { titleCase } from '@/lib/utils'
import { CHAPTERS } from './HeroReel'
import { Experiment } from './Experiment'

const projects = [
  ['Motor Control', 'A robot joint aims for 20°. Adjust the damping to see how far the joint swings past its target.'],
  ['Sorting by Shape', 'Move the dividing line to put circles on the left and squares on the right.'],
  ['Part Inspection', 'A camera checks the four corners of a plate. Choose a missing hole to see what it flags.'],
  ['Wireless Sensors', 'Change the temperature at the motor and compare the reading on the receiving board.'],
  ['Route Planning', 'Move the upper obstacle and see how the robot changes its route across the room.'],
  ['Conveyor Timing', 'Move the belt to the right. The counter advances when the centre of a block crosses the light beam.'],
  ['Gripper Control', 'Adjust the pressure on the gripper and watch how the shape of a soft object changes.'],
]

export function Subjects() {
  const [active, setActive] = useState(0)
  const [title, text] = projects[active]
  return (
    <section id="subjects" className="section" aria-labelledby="subjects-h">
      <div className="wrap">
        <div className="subject-index">
          <h2 id="subjects-h">Lab Projects by Subject</h2>
          <select aria-label="Choose a subject" className="subject-select" value={active}
            onChange={event => setActive(Number(event.target.value))}>
            {TAGS.map((tag, i) => <option key={tag} value={i}>{CHAPTERS[i]}</option>)}
          </select>
          <div className="subject-options" role="group" aria-label="Choose a subject">
            {TAGS.map((tag, i) => (
              <button key={tag} type="button" aria-pressed={active === i} aria-controls="project"
                onClick={() => setActive(i)}>{titleCase(tag)}</button>
            ))}
          </div>
        </div>
        <div id="project">
          <div aria-live="polite" aria-atomic="true">
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <Experiment key={active} index={active} />
        </div>
      </div>
    </section>
  )
}
