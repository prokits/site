import type { Photo } from '../../blocks'

// Every picture deck 1 shows, in one place. The photographs of people are open-licence stand-ins from
// Wikimedia Commons, in public/media/deck/ (their credits: slide 21 and CREDITS.md); the hardware ones
// are the site's own Pexels stand-ins. None shows a face that can be recognised, and none is a Prokits
// lab: replace them with photographs of your own sessions when you have them. Each entry carries:
//   src       the full-size file
//   srcSet    its smaller copies with their widths, when there are any (delete it for a single size)
//   position  the crop's focus (object-position): "50% 50%" is the middle, "0 0" the top-left corner
//   alt       what a screen reader hears
// Change an entry here and every slide, thumbnail and presenter view follows.

export const images = {
  // 01, a tall panel (4:5 portrait)
  cover: {
    src: '/media/deck/cover.webp',
    srcSet: '/media/deck/cover-1000.webp 1000w, /media/deck/cover.webp 2000w',
    position: '30% 50%',
    alt: 'A student holds a tool to the wiring of a wheeled competition robot, one hand on its wheel',
  },
  // 05, the right half of a dark slide: a lab nobody is using
  idleLab: {
    src: '/media/deck/idle-lab.webp',
    srcSet: '/media/deck/idle-lab-1200.webp 1200w, /media/deck/idle-lab.webp 2400w',
    position: '70% 50%',
    alt: 'An empty computer lab: rows of desks, monitors and chairs, with no one at them',
  },
  // 08, the three parts of Prokits
  hardware: {
    src: '/media/tile-hardware.webp',
    srcSet: '/media/tile-hardware-800.webp 800w, /media/tile-hardware.webp 1600w',
    position: '50% 45%',
    alt: 'A robotic arm with a two-finger gripper',
  },
  academy: {
    src: '/media/deck/workshop.webp',
    srcSet: '/media/deck/workshop-1200.webp 1200w, /media/deck/workshop.webp 2400w',
    position: '45% 40%',
    alt: 'Students sit on the floor around a four-wheeled robot they are wiring, a gamepad beside it',
  },
  // the software, not people: the Department report screen, from its top-left corner
  platform: {
    src: '/media/deck/ui-reports-top.webp',
    position: '0 0',
    alt: 'The Department report screen in the Prokits platform: sessions in the lab are on schedule',
  },
  // 09, the four lines of hardware
  arms: {
    src: '/media/hw-arms.webp',
    srcSet: '/media/hw-arms-800.webp 800w, /media/hw-arms.webp 1600w',
    position: '50% 50%',
    alt: 'A preassembled robotic arm with a gripper',
  },
  kits: {
    src: '/media/hw-kits.webp',
    srcSet: '/media/hw-kits-800.webp 800w, /media/hw-kits.webp 1600w',
    position: '50% 50%',
    alt: 'Hands assemble a small robot from a development kit',
  },
  edge: {
    src: '/media/hw-edge.webp',
    srcSet: '/media/hw-edge-800.webp 800w, /media/hw-edge.webp 1600w',
    position: '50% 50%',
    alt: 'An edge AI board on a workbench',
  },
  bench: {
    src: '/media/hw-lab.webp',
    srcSet: '/media/hw-lab-800.webp 800w, /media/hw-lab.webp 1600w',
    position: '60% 50%',
    alt: 'Oscilloscopes and power supplies on a lab bench',
  },
  // 11, faculty training: hands at work on a board
  faculty: {
    src: '/media/deck/hands.webp',
    srcSet: '/media/deck/hands-1200.webp 1200w, /media/deck/hands.webp 2400w',
    position: '55% 50%',
    alt: 'Hands solder wires onto a small circuit board on a wooden bench',
  },
  // 13, schools and colleges
  school: {
    src: '/media/deck/school.webp',
    srcSet: '/media/deck/school-1200.webp 1200w, /media/deck/school.webp 2400w',
    position: '50% 38%',
    alt: 'A school student in uniform writes code at a desktop computer, seen from behind',
  },
  college: {
    src: '/media/deck/college.webp',
    srcSet: '/media/deck/college-1200.webp 1200w, /media/deck/college.webp 2400w',
    position: '50% 50%',
    alt: 'A student assembles an aluminium robot frame in front of a board of hand tools',
  },
  // 12, the Platform's Department reports screen, shot from /platform/ (.taste-skill/capture-ui.mjs)
  reports: {
    src: '/media/deck/ui-reports-top.webp',
    position: '0 0',
    alt: 'The Department report screen: sessions in the lab are on schedule, with this week’s bar the tallest',
  },
} satisfies Record<string, Photo & { position: string }>
