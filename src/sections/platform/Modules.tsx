import type { ReactNode } from 'react'
import {
  AssessmentScreen,
  BookingScreen,
  CourseworkScreen,
  HardwareScreen,
  ReportScreen,
} from '@/mocks/platform/ModuleScreens'

// #modules, dealt `tabs-tour`: the h2 and five tabs on span-5, the shown tab's two sentences under
// them; on span-6 start-7 a lit frame holding the tab's screen, cut by its foot. A real tablist that
// the kit runs (system.js: aria-selected, roving tabindex, the arrow keys; motion.js: the ink pill
// slides). Each tab names its panel and its screen in aria-controls, so both change together; tab 1
// is open in the server's HTML. Every panel keeps one height (platform.css), so nothing moves when a
// tab changes. The copy gives the tabs no link of their own, so a panel holds its two sentences only.

type Tab = { label: string; text: string; alt: string; screen: ReactNode }

const TABS: Tab[] = [
  {
    label: 'Coursework',
    text: 'Share the brief and marking criteria before class. In this exercise, students program an arm to move three blocks and record the run.',
    alt: 'The exercise brief asks students to submit their lab report, recording and waypoints.',
    screen: <CourseworkScreen />,
  },
  {
    label: 'Lab bookings',
    text: 'Book the lab by section. The daily schedule shows who has finished and which class is using the room now.',
    alt: 'Section B has the third booking of the day in the robotics lab.',
    screen: <BookingScreen />,
  },
  {
    label: 'Hardware monitoring',
    text: 'Station 03 needs attention. Its gripper didn’t close, so the lab in-charge knows which group to help and what to check.',
    alt: 'The gripper on the robotic arm at Station 03 failed to close.',
    screen: <HardwareScreen />,
  },
  {
    label: 'Assessment',
    text: 'Review each group’s report alongside the recorded run. Mark the method, results and safety, then leave feedback for the group.',
    alt: 'Group A4 has marks for method and results. The safety assessment is pending.',
    screen: <AssessmentScreen />,
  },
  {
    label: 'Department reports',
    text: 'Check how often classes used the lab this term, which stations needed attention and how many reports still need marking.',
    alt: 'Sessions are on schedule. One station needs attention and three reports await assessment.',
    screen: <ReportScreen />,
  },
]

export function Modules() {
  return (
    <section className="section" id="modules" aria-labelledby="modules-h">
      <div className="wrap">
        <div className="grid fill pf-tour">
          <div className="span-5 pf-tour__text">
            <div className="section-head">
              <h2 id="modules-h">From the brief to the lab report</h2>
            </div>
            <div className="tabs" role="tablist" aria-label="Platform modules">
              {TABS.map((t, i) => (
                <button
                  key={t.label}
                  type="button"
                  className="tab"
                  role="tab"
                  id={`pf-tab-${i + 1}`}
                  aria-selected={i === 0}
                  aria-controls={`pf-panel-${i + 1} pf-screen-${i + 1}`}
                  tabIndex={i === 0 ? 0 : -1}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="pf-panels">
              {TABS.map((t, i) => (
                <div
                  key={t.label}
                  className="pf-panel"
                  role="tabpanel"
                  id={`pf-panel-${i + 1}`}
                  aria-labelledby={`pf-tab-${i + 1}`}
                  tabIndex={0}
                  hidden={i > 0}
                >
                  <p className="t-lead">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="frame frame--split frame--lit frame--fill span-6 start-7 pf-tour__frame">
            <div className="stage stage--fade-b">
              {TABS.map((t, i) => (
                <div
                  key={t.label}
                  className="at-rise fit to-edge pf-screen"
                  id={`pf-screen-${i + 1}`}
                  role="img"
                  aria-label={t.alt}
                  hidden={i > 0}
                >
                  {t.screen}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
