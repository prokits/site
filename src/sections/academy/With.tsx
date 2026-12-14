import { vars } from '@/lib/utils'
import { Others } from '@/sections/shared/Others.tsx'
import { ProgrammeCalendar } from '@/mocks/ProgrammeCalendar'

// `with`, two linked tiles (src/sections/shared/Others.tsx): the hardware the programmes are taught on
// and the platform that runs the lab. Tile 1 is a photograph, a bare <img> so the tile's picture area
// fills with it; tile 2 is live UI, the programme calendar placed as the home page's academy section
// places it (at-rise, its true 440px at most, cut by the area's foot under the fade). The page is flat
// (no data-ground), so the calendar stands on the area's own surface tone; academy.css gives that
// area the page's inverse ground, so both pictures carry the same dark weight side by side.
export function With() {
  return (
    <Others
      id="with"
      h2="Equipment and Coursework"
      line="For a pick-and-place practical, students need a robotic arm and a way to submit a recording of the run."
      tiles={[
        {
          name: 'Hardware',
          line: 'Compare preassembled arms, robotics kits and edge AI devices.',
          linkLabel: 'Browse Hardware',
          href: '/hardware/',
          visual: (
            <img
              src="/media/tile-hardware.webp"
              srcSet="/media/tile-hardware-800.webp 800w, /media/tile-hardware.webp 1600w"
              sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 36px), 628px"
              alt="A black robot arm with a silver two-finger gripper on a black background."
              width={1600}
              height={900}
              loading="lazy"
            />
          ),
        },
        {
          name: 'Platform',
          line: 'Share the brief before class and mark lab reports afterwards.',
          linkLabel: 'Explore the Platform',
          href: '/platform/',
          visual: (
            <div className="stage stage--fade-b">
              <div
                className="at-rise fit to-edge"
                style={vars({ '--fit-max': '440px', '--ax': 'max(32px, 50% - 220px)', '--ay': '32px', '--ay-sm': '20px' })}
              >
                <ProgrammeCalendar />
              </div>
            </div>
          ),
        },
      ]}
    />
  )
}
