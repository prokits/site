import { Others } from '@/sections/shared/Others.tsx'

// `with`, two linked tiles (src/sections/shared/Others.tsx): the hardware that hardware monitoring
// watches and the programmes taught in the lab the platform runs. Both pictures are photographs, bare
// <img>s, so each tile's picture area fills with one (the page's own UI is everywhere above).
export function With() {
  return (
    <Others
      id="with"
      h2="Planning a Robotics Course"
      line="Choose the equipment for your lab and a teaching format for your timetable."
      tiles={[
        {
          name: 'Hardware',
          line: 'Compare robotic arms, development kits and equipment for a full lab.',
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
          name: 'Academy',
          line: 'Find workshops, semester courses and faculty training.',
          linkLabel: 'View Programmes',
          href: '/academy/',
          visual: (
            <img
              src="/media/tile-academy.webp"
              srcSet="/media/tile-academy-800.webp 800w, /media/tile-academy.webp 1600w"
              sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 36px), 628px"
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
