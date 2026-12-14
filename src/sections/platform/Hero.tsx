import { StationExplorer } from '@/mocks/platform/StationExplorer'

export function PlatformHero() {
  return (
    <section className="hero platform-intro" id="session" data-enter="" aria-labelledby="session-h">
      <div className="wrap">
        <div className="hero-text">
          <h1 id="session-h">Robotics Lab Software</h1>
          <div>
            <p>Schedule practicals, check equipment and mark reports. Select a station to follow a group through a sample class.</p>
            <a className="link" href="#modules">Explore the Modules</a>
          </div>
        </div>
        <div className="platform-example" data-enter-media="">
          <StationExplorer />
        </div>
      </div>
    </section>
  )
}
