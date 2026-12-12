import type { CSSProperties, ReactNode } from 'react'
import { vars } from '@/lib/utils'
import { DepartmentToggles, FacultySearch, InChargeNotify, StudentFiles } from '@/mocks/platform/RoleFragments'

// #roles, dealt `features-2x2` on the surface ground, with the page's section moment
// `line-carries-colour` (from the base ground of #modules before it): the h2 that runs on in grey,
// then four open cards (the title and two lines on the ground, an inset panel under them), each panel a
// small fragment of what that role sees, placed as the recipe places it (references/cards.md). One
// screen at 1440x900, so the panels are short (platform.css #roles .panel) and every fragment is cut
// by the panel's foot under its first rows. All four stand as written: none of them loops, so the
// section carries no pause control.

type Role = {
  title: string
  text: string
  place: string
  style: CSSProperties
  stage?: string
  frag: ReactNode
}

const ROLES: Role[] = [
  {
    title: 'Faculty',
    text: 'Find the assignment brief, marking criteria and reports for the same practical.',
    place: 'at-rise fit to-edge',
    style: vars({ '--fit-max': '400px', '--ax': 'max(24px, 50% - 200px)', '--ay': '24px', '--ay-sm': '20px' }),
    frag: <FacultySearch />,
  },
  {
    title: 'Lab in-charge',
    text: 'See when a group checks in, a station goes offline or a gripper fails to close.',
    place: 'at-rise fit',
    style: vars({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '24px', '--ay-sm': '24px' }),
    frag: <InChargeNotify />,
  },
  {
    title: 'Students',
    text: 'Submit a recording of the run and the arm’s waypoints with the lab report.',
    place: 'at-corner wide',
    style: vars({ '--w': '680px', '--ax': '32px', '--ay': '24px', '--ay-sm': '24px' }),
    stage: 'stage--fade-br',
    frag: <StudentFiles />,
  },
  {
    title: 'Deans and heads of department',
    text: 'Review weekly lab use and compare assessment results across sections.',
    place: 'at-right to-edge',
    style: vars({ '--ax': '32px', '--ay': '24px', '--ay-sm': '20px' }),
    frag: <DepartmentToggles />,
  },
]

export function Roles() {
  return (
    <section
      className="section ground-surface"
      id="roles"
      aria-labelledby="roles-h"
      data-moment="line-carries-colour"
      data-moment-opts='{"from":"base"}'
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="roles-h">Prokits by role</h2>
        </div>
        <div className="grid fill pf-roles">
          {ROLES.map((r) => (
            <article key={r.title} className="card card--row card--open span-6">
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              {/* one block for the moment: the panel shows whole once the line has passed it, and the
                  moment never reaches into the fragment (whose script restores its own rows) */}
              <div className="panel" data-moment-block="">
                <div className={`stage ${r.stage ?? 'stage--fade-b'}`} aria-hidden="true">
                  <div className={r.place} style={r.style}>
                    {r.frag}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
