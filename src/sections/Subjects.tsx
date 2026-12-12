import { useState } from 'react'
import { TAGS } from '@/articles/meta'
import { Experiment } from './Experiment'

const projects = [
  ['Motor control', 'Set a robot joint to 20°. Tune the controller to reduce how far the joint swings past its target.'],
  ['Sorting by shape', 'Train a classifier on circles and squares, then test it on shapes it hasn’t seen.'],
  ['Part inspection', 'Use a camera to find a missing hole in a plate before the part leaves the bench.'],
  ['Wireless sensors', 'Measure the temperature at a motor and send readings to a second board.'],
  ['Route planning', 'Plan a path across a room, move an obstacle and calculate a new route.'],
  ['Conveyor timing', 'Use a light sensor to count parts as they pass and stop the belt after a batch.'],
  ['Gripper control', 'Use pressure readings to adjust a gripper as it picks up a soft object.'],
]

export function Subjects() {
  const [active, setActive] = useState(0)
  const [title, text] = projects[active]
  return (
    <section id="subjects" className="section" aria-labelledby="subjects-h">
      <div className="wrap">
        <div className="subject-index">
          <h2 id="subjects-h">Lab projects by subject</h2>
          <select aria-label="Choose a subject" className="subject-select" value={active}
            onChange={event => setActive(Number(event.target.value))}>
            {TAGS.map((tag, i) => <option key={tag} value={i}>{i === 1 ? 'AI and machine learning' : tag}</option>)}
          </select>
          <div className="subject-options" role="group" aria-label="Choose a subject">
            {TAGS.map((tag, i) => (
              <button key={tag} type="button" aria-pressed={active === i} aria-controls="project"
                onClick={() => setActive(i)}>{tag}</button>
            ))}
          </div>
        </div>
        <div id="project" aria-live="polite" aria-atomic="true">
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
          <Experiment index={active} />
        </div>
      </div>
    </section>
  )
}
