export const equipment = [
  { id: 'arms', title: 'Robotic arms', description: 'Program a preassembled arm to pick up and place parts.' },
  { id: 'kits', title: 'Robotics kits', description: 'Build a mobile robot and test how it handles a turn.' },
  { id: 'edge', title: 'Edge AI kits', description: 'Run a vision model directly on the board.' },
  { id: 'lab', title: 'Lab equipment', description: 'Equip a teaching lab or update an existing one.' },
] as const

export function productHref(id: string) {
  return `/hardware/#hw-${id}`
}

export function productThumbnails(id: string) {
  return `/media/hw-${id}-160.webp 160w, /media/hw-${id}-360.webp 360w, /media/hw-${id}-800.webp 800w`
}
