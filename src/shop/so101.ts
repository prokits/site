// The SO101 Arm Kit's facts, as /shop/so101/ prints them (src/pages/KitPage.tsx).
//
// Where the figures come from, read on 29 December 2026:
// - the servos: Waveshare's ST3215 page (waveshare.com/st3215-servo.htm). Feetech sells the same servo as
//   the STS3215. The 7.4 V one is rated up to 19.5 kg·cm; the lower gear ratios the SO-101's own design
//   uses in some of the leader's joints give less, so keep "up to"
// - the joints, the parts and the licence: the SO-101's repository (github.com/TheRobotStudio/SO-ARM100)
import type { KitFacts } from './facts.ts'

export const SO101_FACTS: KitFacts = {
  arms: [
    ['Role', 'You move it by hand', 'Copies the leader'],
    ['Joints', 'Five, plus a trigger', 'Five, plus a gripper'],
    ['Servos', 'Six ST3215, 7.4 V', 'Six ST3215, 12 V'],
    ['Servo torque', 'Up to 19.5 kg·cm', 'Up to 30 kg·cm'],
  ],
  both: [
    ['Servo make', 'Feetech or Waveshare'],
    ['Servo gears', 'Metal'],
    ['Position sensing', '360° magnetic encoder, 4,096 steps a turn'],
    ['Servo feedback', 'Position, speed, load and voltage'],
    ['Servo bus', 'TTL serial, up to 1 Mbps'],
    ['Servo size', '45.2 × 35 × 24.7 mm'],
    ['Driver board', 'Waveshare bus servo board, one for each arm'],
    ['Computer connection', 'USB'],
    ['Mounting', 'Clamps to a desk'],
    ['Software', 'Works with LeRobot, an open-source robot learning library'],
    ['Design', 'SO-101, open source under Apache 2.0'],
  ],
  box: [
    ['12 ST3215 servos', 'Six at 12 V for the follower, six at 7.4 V for the leader'],
    ['2 Waveshare bus servo boards', 'One for each arm'],
    ['2 power supplies', 'One for each arm'],
    ['2 USB cables', 'One from each arm to your computer'],
    ['Table clamps', 'To hold both arms steady on a desk'],
    ['3D-printed parts', 'Everything that makes up the two arms'],
    ['Servo cables, horns and screws', 'All you need to put the arms together'],
  ],
  need: 'Cameras are not included, and you need your own computer to run the arms.',
}
