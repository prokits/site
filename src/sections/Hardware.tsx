import { vars } from '@/lib/utils'
import { ArmWindow, BuildChecklist, EdgeNotify, LAB_DIAGRAM } from '@/mocks/HardwareMocks'

// `hardware`, features-2x2 on the page ground: four open cards (.card--open) with 336px panels on the lit
// ground. Two rows do not fit one screen at 1440 (the h2 and four cards run past 708px), so the section
// is two screens as two groups (.g2, and .g2m on a phone): the h2 and the first row, then the second row
// (a card a row on a tablet and a phone). The arm's window is the group's one loop; the diagram holds
// still and plays on hover (data-dg-still). Where the checklist and the notes start (--hw-ay-kit,
// --hw-ay-edge) is set per width in page.css: whole and centred in the stretched panels from 1280,
// 72px down and cut by the panel's foot below that.
export function Hardware() {
  return (
    <section className="section g2 g2m" id="hardware" aria-labelledby="hardware-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="hardware-h">
              Hardware. <span className="muted">Four product lines for the teaching lab.</span>
            </h2>
          </div>
          <div className="grid">
            <article className="card card--row card--open span-6">
              <h3>Preassembled robotic arms</h3>
              <p>The robotic arm arrives assembled. A class can start work on it without building it first.</p>
              <div className="panel">
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise fit"
                    style={vars({ '--fit-max': '456px', '--ax': 'max(24px, 50% - 228px)', '--ay': '40px', '--ay-sm': '24px' })}
                    data-ui-loop=""
                  >
                    <ArmWindow />
                  </div>
                </div>
              </div>
            </article>
            <article className="card card--row card--open span-6">
              <h3>Robotics development kits</h3>
              <p>For students who develop their own robots. Each kit holds the parts for a build, which suits project work.</p>
              <div className="panel">
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise fit"
                    style={vars({ '--fit-max': '340px', '--ax': 'max(24px, 50% - 170px)', '--ay': 'var(--hw-ay-kit)', '--ay-sm': '24px' })}
                  >
                    <BuildChecklist />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="grid">
          <article className="card card--row card--open span-6">
            <h3>AI edge-computing kits</h3>
            <p>AI models run on the kit itself, at the edge. Students test their own models on real hardware.</p>
            <div className="panel">
              <div className="stage stage--fade-b">
                <div
                  className="at-rise fit"
                  style={vars({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': 'var(--hw-ay-edge)', '--ay-sm': '24px' })}
                >
                  <EdgeNotify />
                </div>
              </div>
            </div>
          </article>
          <article className="card card--row card--open span-6">
            <h3>Complete laboratory equipment</h3>
            <p>The complete set of laboratory equipment from one supplier, for a department equipping a whole lab at once.</p>
            <div className="panel">
              <div className="dg" data-diagram={LAB_DIAGRAM} data-dg-still="" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
