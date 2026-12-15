import { Arrow } from '@/components/Arrow'

// A pointer to the Careers page before the closing band: one row, the whole of it a link.
export function Hiring() {
  return (
    <section className="ab-hiring" aria-labelledby="hiring-h">
      <div className="wrap">
        <a className="ab-hiring__row" href="/careers/" aria-labelledby="hiring-h hiring-go" aria-describedby="hiring-line">
          <span className="ab-hiring__words">
            <h2 id="hiring-h">Join a Small Robotics Team</h2>
            <p id="hiring-line">The work runs from the code on an arm to the first practical in a college lab.</p>
          </span>
          <span className="ab-hiring__go" id="hiring-go">
            See Careers
            <Arrow />
          </span>
        </a>
      </div>
    </section>
  )
}
