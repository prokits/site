import { StationExplorer } from '@/mocks/platform/StationExplorer'

export function Platform() {
  return (
    <section className="section lab-preview" id="platform" aria-labelledby="platform-h">
      <div className="wrap">
        <div className="preview-heading">
          <h2 id="platform-h">Lab management software</h2>
          <div>
            <p className="home-lead">
              Set coursework and review lab reports in Prokits. Select a station in the sample session to see which groups need help.
            </p>
            <a className="link" href="/platform/">Explore the platform</a>
          </div>
        </div>
        <StationExplorer />
      </div>
    </section>
  )
}
