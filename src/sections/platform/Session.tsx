import { StationExplorer } from '@/mocks/platform/StationExplorer'

export function Session() {
  return (
    <section className="section lab-preview" id="session" aria-labelledby="session-h">
      <div className="wrap">
        <div className="preview-heading">
          <h2 id="session-h">Inside a robotics practical</h2>
          <div>
            <p className="home-lead">
              Group B2 has picked up the block. At Station 03, the gripper is still open. Select a station to check the group’s progress.
            </p>
            <a className="link" href="#modules">Explore the modules</a>
          </div>
        </div>
        <StationExplorer />
      </div>
    </section>
  )
}
