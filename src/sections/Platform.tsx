import { AssessmentDoc, SubmissionsWindow } from '@/mocks/AssessmentApp'

// `platform`, app-frame on the band's surface ground (the band's second section): the h2 on span-5, the
// paragraph on span-6 start-7, then one app window across the .wrap down to the section's foot: the
// submissions list beside the open assessment, which carries the loop.
export function Platform() {
  return (
    <section className="section ground-surface" id="platform" aria-labelledby="platform-h">
      <div className="wrap">
        <div className="grid">
          <h2 id="platform-h" className="span-5">
            The platform that runs the lab
          </h2>
          <p className="t-lead span-6 start-7">
            Five modules cover a lab day: learning management for coursework, lab management for the session, hardware
            monitoring during it, student assessment after, and institutional dashboards for the department.
          </p>
        </div>
        <div
          className="ui app fill"
          role="img"
          aria-label="The Prokits platform showing a list of student submissions beside one open assessment."
          data-ui-pause-host=""
        >
          <div className="app__pane app__pane--list">
            <SubmissionsWindow />
          </div>
          <div className="app__pane app__pane--open" data-ui-loop="">
            <AssessmentDoc />
          </div>
        </div>
      </div>
    </section>
  )
}
