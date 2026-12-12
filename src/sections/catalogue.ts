export const equipment = [
  { id: 'arms', title: 'Robotic arms', description: 'Program a preassembled arm to pick up and place parts.' },
  { id: 'kits', title: 'Robotics kits', description: 'Build a mobile robot and test how it handles a turn.' },
  { id: 'edge', title: 'Edge AI kits', description: 'Run a vision model directly on the board.' },
  { id: 'lab', title: 'Lab equipment', description: 'Equip a teaching lab or update an existing one.' },
] as const

export function productHref(id: string) {
  return `/hardware/#hw-${id}`
}
