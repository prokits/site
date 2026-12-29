// The OMX Arm Kit's facts, as /shop/omx/ prints them (src/pages/KitPage.tsx). The kit is what ROBOTIS sells
// as the OMX-AI: the OMX-L leader and the OMX-F follower, which it only sells as a set.
//
// Where the figures come from, read on 29 December 2026:
// - the arms and the box: ROBOTIS's own pages (ai.robotis.com/omx/hardware_omx.html, introduction_omx.html
//   and assembly_guide_omx.html, which says that the camera is sold separately)
// - the torque: the stall torque of the strongest motor in each arm, from ROBOTIS's manual
//   (emanual.robotis.com, XL330-M288-T at 5 V and XL430-W250-T at 12 V), 1 N·m being 10.2 kg·cm
import type { KitFacts } from './facts.ts'

// a word joiner after the hyphen keeps a motor's name on one line
const M288 = 'XL330-\u2060M288'
const M077 = 'XL330-\u2060M077'
const W250 = 'XL430-\u2060W250'

export const OMX_FACTS: KitFacts = {
  arms: [
    ['Role', 'You move it by hand', 'Copies the leader'],
    ['Joints', 'Five, plus a trigger', 'Five, plus a gripper'],
    ['Motors', `Five ${M288}, one ${M077}`, `Three ${W250}, three ${M288}`],
    ['Motor torque', 'Up to 5.3 kg·cm', 'Up to 15.3 kg·cm'],
    ['Payload', 'Not for lifting', '250 g, or 100 g at full reach'],
    ['Full reach', '335 mm', '400 mm'],
    ['Weight', '360 g', '560 g'],
    ['Power', '5 V, from its USB cable', '12 V, from the power supply'],
  ],
  both: [
    ['Motor make', 'ROBOTIS DYNAMIXEL'],
    ['Position sensing', '4,096 steps a turn'],
    ['Motor bus', 'TTL serial, 1 Mbps'],
    ['Setup', 'Motors numbered and calibrated at the factory'],
    ['Controller board', 'OpenRB-150, one for each arm'],
    ['Computer connection', 'USB-C'],
    ['Mounting', 'Clamps to a desk'],
    ['Software', 'Works with ROS 2 and with LeRobot, an open-source robot learning library'],
  ],
  box: [
    ['12 DYNAMIXEL motors', 'Six for the leader, six for the follower'],
    ['2 OpenRB-150 controller boards', 'One for each arm'],
    ['Power supply', '12 V, for the follower. The leader runs from USB'],
    ['Power board and DC converter', 'To feed the follower’s motors'],
    ['2 USB-C cables', 'One from each arm to your computer'],
    ['4 clamps', 'To hold both arms steady on a desk'],
    ['3D-printed parts', 'Everything that makes up the two arms'],
    ['Bolts', 'For the frame and the mounts'],
  ],
  need: 'You need your own computer to run the arms.',
}
