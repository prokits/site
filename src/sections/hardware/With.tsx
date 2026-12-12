import { vars } from '@/lib/utils'
import { ArmWindow } from '@/mocks/HardwareMocks'
import { Others } from '@/sections/shared/Others.tsx'

// `with`, two linked tiles (src/sections/shared/Others.tsx): the platform and the academy. The platform's
// tile holds live UI, the arm's window from hardware monitoring (the same mock as the home page's
// hardware card), on the page's lit ground (a cards.css .panel filling the tile's picture area, its
// corners the tile's), rising out of the foot: held on its finished picture, no loop. The academy's tile
// is a photograph, a bare <img> as Others asks.
export function With() {
  return (
    <Others
      id="with"
      h2="Teaching with Prokits hardware"
      line="Faculty can practise an exercise on the equipment before running it with a class."
      tiles={[
        {
          name: 'Platform',
          line: 'Check which stations are in use and where a group needs help.',
          linkLabel: 'Explore the platform',
          href: '/platform/',
          visual: (
            <div
              className="panel with__panel"
              role="img"
              aria-label="The Prokits platform showing hardware monitoring during a lab session."
            >
              <div className="stage stage--fade-b">
                <div
                  className="at-rise fit"
                  style={vars({ '--fit-max': '456px', '--ax': 'max(24px, 50% - 228px)', '--ay': '32px', '--ay-sm': '16px' })}
                >
                  <ArmWindow />
                </div>
              </div>
            </div>
          ),
        },
        {
          name: 'Academy',
          line: 'Prepare to teach robotics or AI in a faculty development programme.',
          linkLabel: 'View programmes',
          href: '/academy/',
          visual: (
            <img
              src="/media/tile-academy.webp"
              srcSet="/media/tile-academy-800.webp 800w, /media/tile-academy.webp 1600w"
              sizes="(max-width: 639px) 120vw, (max-width: 1023px) 95vw, min(628px, 50vw - 92px)"
              alt="Three people in aprons and safety glasses work on a small robot at a bench."
              width={1600}
              height={900}
              loading="lazy"
            />
          ),
        },
      ]}
    />
  )
}
