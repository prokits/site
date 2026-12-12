import { Arrowhead } from '../_lib/wave.tsx'
import { Axes, between, linePath, px, py } from '../_lib/plot.tsx'
import type { Frame } from '../_lib/plot.tsx'

/* ------------------------------------------------------------ the loop */

export function LoopDiagram() {
  return (
    <svg
      className="fg"
      viewBox="0 0 640 184"
      role="img"
      aria-label="Block diagram of the position loop. The setpoint and the measured position, both in encoder counts, are subtracted to give the error. The PID controller turns the error into a duty between minus one and one. An H-bridge turns the duty into a voltage across the motor, which drives the output through the gearbox against a load torque. An encoder on the motor shaft feeds the position back."
    >
      <text className="fg-text" x="0" y="52">setpoint</text>
      <path className="fg-line" d="M0 64 H76" />
      <Arrowhead x={84} y={64} dir="right" />
      <circle className="fg-box" cx="96" cy="64" r="12" />
      <text className="fg-text fg-text--ink" x="72" y="56" textAnchor="middle">+</text>
      <text className="fg-text fg-text--ink" x="80" y="96" textAnchor="middle">−</text>

      <path className="fg-line" d="M108 64 H152" />
      <Arrowhead x={160} y={64} dir="right" />
      <text className="fg-text" x="132" y="52" textAnchor="middle">error</text>

      <rect className="fg-box fg-box--ink" x="160" y="40" width="88" height="48" rx="8" />
      <text className="fg-name fg-name--paper" x="204" y="62" textAnchor="middle">PID</text>
      <text className="fg-text fg-text--paper" x="204" y="78" textAnchor="middle">1 kHz</text>

      <path className="fg-line" d="M248 64 H300" />
      <Arrowhead x={308} y={64} dir="right" />
      <text className="fg-text" x="276" y="52" textAnchor="middle">duty</text>

      <rect className="fg-box" x="308" y="40" width="112" height="48" rx="8" />
      <text className="fg-name" x="364" y="62" textAnchor="middle">H-bridge</text>
      <text className="fg-text" x="364" y="78" textAnchor="middle">PWM, 12 V</text>

      <path className="fg-line" d="M420 64 H464" />
      <Arrowhead x={472} y={64} dir="right" />
      <text className="fg-text" x="444" y="52" textAnchor="middle">volts</text>

      <rect className="fg-box" x="472" y="40" width="112" height="48" rx="8" />
      <text className="fg-name" x="528" y="62" textAnchor="middle">Motor</text>
      <text className="fg-text" x="528" y="78" textAnchor="middle">and gearbox</text>

      <path className="fg-line" d="M584 64 H632" />
      <Arrowhead x={640} y={64} dir="right" />
      <text className="fg-text" x="612" y="52" textAnchor="middle">angle</text>

      <text className="fg-text" x="504" y="12" textAnchor="end">load torque</text>
      <path className="fg-line fg-line--muted" d="M512 8 H528 V32" />
      <Arrowhead x={528} y={40} dir="down" className="fg-fill fg-fill--muted" />

      {/* feedback: the encoder is on the motor shaft */}
      <path className="fg-line" d="M528 88 V152 H428" />
      <Arrowhead x={420} y={152} dir="left" />
      <rect className="fg-box" x="308" y="128" width="112" height="48" rx="8" />
      <text className="fg-name" x="364" y="150" textAnchor="middle">Encoder</text>
      <text className="fg-text" x="364" y="166" textAnchor="middle">64 counts/rev</text>
      <path className="fg-line" d="M308 152 H96 V84" />
      <Arrowhead x={96} y={76} dir="up" />
      <text className="fg-text" x="202" y="140" textAnchor="middle">position, counts</text>
    </svg>
  )
}

/* Curves from simulate.py (the model printed in the article): 12 V gearmotor, 102.08:1, 64 counts per motor revolution,
   0.245 N*m load, 1 kHz loop. Flat lists of t in ms, value. Thinned to what a 640-unit plot can show. */

/* P only, Kp = 0.0005, 20 degree step: angle in degrees */
const P_LOW = [-50, -2.22, 8, -2.18, 24, -1.92, 41, -1.42, 58, -0.74, 78, 0.22, 178, 5.79, 206, 7.21, 232, 8.4, 262, 9.59, 293, 10.63, 324, 11.48, 357, 12.19, 389, 12.71, 423, 13.11, 460, 13.41, 500, 13.6, 571, 13.73, 799, 13.73]

/* P only, Kp = 0.002 */
const P_MID = [-50, -0.66, 3, -0.64, 7, -0.53, 12, -0.29, 17, 0.08, 22, 0.54, 33, 1.89, 46, 3.94, 59, 6.32, 100, 14.28, 114, 16.69, 127, 18.65, 142, 20.51, 156, 21.83, 163, 22.34, 171, 22.8, 178, 23.1, 186, 23.33, 195, 23.46, 204, 23.47, 215, 23.35, 226, 23.12, 248, 22.43, 298, 20.4, 323, 19.53, 350, 18.86, 377, 18.49, 399, 18.41, 799, 18.41]

/* P only, Kp = 0.008 */
const P_HIGH = [-50, -0.17, 0, -0.17, 4, -0.11, 9, 0.12, 14, 0.52, 19, 1.08, 24, 1.79, 31, 3, 38, 4.46, 52, 8.03, 65, 12, 89, 20.18, 100, 23.33, 107, 24.89, 113, 25.88, 119, 26.56, 122, 26.77, 126, 26.93, 130, 26.95, 135, 26.79, 140, 26.45, 145, 25.94, 156, 24.38, 182, 19.72, 194, 17.9, 201, 17.08, 207, 16.56, 213, 16.21, 220, 16.02, 224, 16.02, 229, 16.1, 239, 16.54, 250, 17.35, 275, 19.64, 287, 20.59, 294, 21.01, 300, 21.29, 306, 21.48, 313, 21.59, 323, 21.55, 333, 21.34, 344, 20.96, 369, 19.87, 381, 19.43, 394, 19.1, 407, 18.96, 427, 19.06, 474, 19.78, 498, 19.97, 594, 19.84, 799, 19.84]

/* PD, Kp = 0.008, Kd = 0.0002 */
const PD = [-50, -0.12, 0, -0.12, 2, -0.1, 5, -0.02, 9, 0.18, 13, 0.49, 17, 0.9, 22, 1.54, 28, 2.5, 39, 4.74, 48, 6.98, 72, 13.62, 80, 15.5, 87, 16.88, 96, 18.29, 100, 18.79, 105, 19.31, 110, 19.71, 115, 20.03, 120, 20.25, 125, 20.41, 129, 20.48, 134, 20.54, 139, 20.55, 144, 20.53, 155, 20.44, 183, 20.11, 197, 19.99, 206, 19.93, 217, 19.89, 236, 19.86, 256, 19.85, 799, 19.85]

/* PID, Kp = 0.008, Ki = 0.05, Kd = 0.0002 */
const PID = [-50, 0, 0, 0, 2, 0.02, 4, 0.06, 6, 0.14, 10, 0.37, 14, 0.7, 18, 1.13, 23, 1.81, 29, 2.8, 40, 5.09, 50, 7.64, 76, 14.98, 84, 16.91, 92, 18.55, 101, 20.03, 106, 20.68, 111, 21.22, 116, 21.66, 122, 22.06, 127, 22.29, 133, 22.48, 137, 22.55, 142, 22.58, 148, 22.57, 154, 22.51, 160, 22.42, 168, 22.27, 195, 21.63, 207, 21.37, 217, 21.18, 228, 21, 241, 20.83, 255, 20.69, 270, 20.59, 291, 20.49, 329, 20.38, 412, 20.22, 452, 20.16, 484, 20.14, 508, 20.11, 577, 20.1, 628, 20.05, 799, 20.05]

/* PID, 180 degree step, integrator clamped: angle */
const WIND_CLAMP = [-100, 0, 12, 0.5, 40, 5.1, 72, 14.5, 118, 33.1, 176, 61.2, 244, 97.2, 377, 170.4, 400, 179.1, 425, 183.4, 452, 184, 557, 180.8, 710, 180.3, 1999, 180.1]

/* PID, 180 degree step, integrator free: angle */
const WIND_FREE = [-100, 0, 2, 0, 20, 1.4, 38, 4.6, 58, 10, 104, 27, 166, 56.1, 251, 101, 638, 318.2, 656, 325.6, 675, 329.1, 699, 328.7, 726, 323.5, 757, 313.4, 793, 298, 837, 275.8, 892, 245.2, 1076, 135.2, 1094, 127.5, 1113, 123.5, 1126, 122.8, 1141, 123.6, 1172, 129.3, 1210, 141.7, 1279, 170.2, 1301, 175.6, 1325, 178.4, 1353, 179.2, 1999, 180]

/* the integral term of the clamped run, in duty */
const INT_CLAMP = [-100, 0.057, 356, 0.057, 403, 0.44, 517, 0.141, 680, 0.052, 1999, 0.023]

/* the integral term of the free run, in duty */
const INT_FREE = [-100, 0.06, -1, 0.06, 61, 9.97, 111, 17.22, 159, 23.27, 205, 28.09, 252, 31.97, 276, 33.53, 299, 34.75, 323, 35.75, 346, 36.43, 369, 36.84, 393, 36.98, 433, 36.56, 473, 35.33, 512, 33.33, 552, 30.48, 587, 27.31, 622, 23.51, 650, 20.03, 748, 7.06, 782, 3.06, 814, -0.29, 851, -3.57, 887, -6.12, 923, -7.99, 959, -9.17, 982, -9.56, 1005, -9.66, 1028, -9.47, 1051, -8.98, 1086, -7.69, 1163, -3.83, 1201, -2.19, 1240, -0.99, 1279, -0.38, 1324, -0.19, 1525, -0.01, 1999, 0.06]

/* --------------------------------------------------------- step plots */

/* the setpoint as the plots draw it: 0 before the step, `level` after */
const setpointPath = (f: Frame, level: number) => `M${px(f, f.t0)} ${py(f, 0)} H${px(f, 0)} V${py(f, level)} H${px(f, f.t1)}`

function Key({ x, cls, children }: { x: number; cls: string; children: string }) {
  return (
    <g>
      <path className={`fg-line ${cls}`} d={`M${x} 12 H${x + 24}`} />
      <text className="fg-text" x={x + 32} y="16">{children}</text>
    </g>
  )
}

export function StepPOnly() {
  const f: Frame = { x: 48, y: 40, w: 560, h: 216, t0: -50, t1: 800, v0: -5, v1: 30 }
  return (
    <svg
      className="fg"
      viewBox="0 0 640 304"
      role="img"
      aria-label="Simulated response to a 20 degree step with proportional control only, at three gains. At Kp 0.0005 the joint rises slowly and stops at 13.7 degrees. At 0.002 it overshoots to 23.5 degrees and settles at 18.4. At 0.008 it overshoots to 27 degrees, rings for about 400 milliseconds and settles at 19.8."
    >
      <Key x={48} cls="fg-line--muted">Kp = 0.0005</Key>
      <Key x={216} cls="">Kp = 0.002</Key>
      <Key x={376} cls="fg-line--accent">Kp = 0.008</Key>
      <Axes frame={f} xTicks={[0, 200, 400, 600, 800]} yTicks={[0, 10, 20, 30]} xLabel="time, ms" yLabel="degrees">
        <path className="fg-guide" d={setpointPath(f, 20)} />
        <text className="fg-text" x={f.x + f.w} y={py(f, 20) - 8} textAnchor="end">setpoint</text>
        <path className="fg-line fg-line--muted" d={linePath(f, P_LOW)} />
        <path className="fg-line" d={linePath(f, P_MID)} />
        <path className="fg-line fg-line--accent" d={linePath(f, P_HIGH)} />
      </Axes>
    </svg>
  )
}

export function StepPvsPD() {
  const f: Frame = { x: 48, y: 40, w: 560, h: 216, t0: -50, t1: 600, v0: -5, v1: 30 }
  return (
    <svg
      className="fg"
      viewBox="0 0 640 304"
      role="img"
      aria-label="Simulated response to the same 20 degree step with Kp 0.008, with and without a derivative term. Proportional control alone overshoots to 27 degrees and rings. With Kd 0.0002 the overshoot falls to half a degree and the joint settles in 170 milliseconds."
    >
      <Key x={48} cls="">P only, Kp = 0.008</Key>
      <Key x={264} cls="fg-line--accent">PD, Kd = 0.0002</Key>
      <Axes frame={f} xTicks={[0, 100, 200, 300, 400, 500, 600]} yTicks={[0, 10, 20, 30]} xLabel="time, ms" yLabel="degrees">
        <path className="fg-guide" d={setpointPath(f, 20)} />
        <text className="fg-text" x={f.x + f.w} y={py(f, 20) - 8} textAnchor="end">setpoint</text>
        <path className="fg-line" d={linePath(f, between(P_HIGH, f.t0, f.t1))} />
        <path className="fg-line fg-line--accent" d={linePath(f, between(PD, f.t0, f.t1))} />
      </Axes>
    </svg>
  )
}

export function StepPDvsPID() {
  const f: Frame = { x: 48, y: 40, w: 560, h: 216, t0: 0, t1: 800, v0: 17.5, v1: 23.5 }
  /* only the part of each curve inside this zoomed window, entering at the bottom edge */
  const inside = (pts: number[]) => {
    const out: number[] = []
    for (let i = 0; i + 1 < pts.length; i += 2) {
      if (pts[i + 1] >= f.v0) {
        if (out.length === 0 && i >= 2) {
          const [t0, v0, t1, v1] = [pts[i - 2], pts[i - 1], pts[i], pts[i + 1]]
          out.push(t0 + ((f.v0 - v0) / (v1 - v0)) * (t1 - t0), f.v0)
        }
        out.push(pts[i], pts[i + 1])
      }
    }
    return out
  }
  return (
    <svg
      className="fg"
      viewBox="0 0 640 304"
      role="img"
      aria-label="The top of the same simulated 20 degree step, enlarged, with and without an integral term. The PD controller settles 0.15 degrees below the setpoint and stays there. With Ki 0.05 the PID controller overshoots to 22.6 degrees and then comes back to the setpoint within half a second."
    >
      <Key x={48} cls="">PD</Key>
      <Key x={136} cls="fg-line--accent">PID, Ki = 0.05</Key>
      <Axes frame={f} xTicks={[0, 200, 400, 600, 800]} yTicks={[18, 19, 20, 21, 22, 23]} xLabel="time, ms" yLabel="degrees">
        <path className="fg-guide" d={`M${f.x} ${py(f, 20)} H${f.x + f.w}`} />
        <text className="fg-text" x={f.x + f.w} y={py(f, 20) - 8} textAnchor="end">setpoint</text>
        <path className="fg-line" d={linePath(f, inside(PD))} />
        <path className="fg-line fg-line--accent" d={linePath(f, inside(PID))} />
        <text className="fg-text fg-text--ink" x={f.x + f.w} y={py(f, 19.85) + 20} textAnchor="end">PD rests 3 counts low</text>
      </Axes>
    </svg>
  )
}

export function Windup() {
  const top: Frame = { x: 48, y: 40, w: 560, h: 144, t0: -100, t1: 2000, v0: 0, v1: 360 }
  const low: Frame = { x: 48, y: 232, w: 560, h: 96, t0: -100, t1: 2000, v0: -12, v1: 40 }
  const ticks = [0, 500, 1000, 1500, 2000]
  return (
    <svg
      className="fg"
      viewBox="0 0 640 376"
      role="img"
      aria-label="Simulated response to a 180 degree step, where the drive saturates for 350 milliseconds, with and without anti-windup. With the integrator clamped the joint overshoots by 4 degrees and settles. With the integrator free the integral term climbs to 37 times full duty, the joint overshoots to 329 degrees and takes 1.3 seconds to return."
    >
      <Key x={48} cls="fg-line--accent">integrator clamped</Key>
      <Key x={248} cls="">integrator free</Key>
      <Axes frame={top} xTicks={ticks} yTicks={[0, 90, 180, 270, 360]} xLabel="" yLabel="degrees" hideX>
        <path className="fg-guide" d={setpointPath(top, 180)} />
        <path className="fg-line" d={linePath(top, WIND_FREE)} />
        <path className="fg-line fg-line--accent" d={linePath(top, WIND_CLAMP)} />
      </Axes>
      <Axes frame={low} xTicks={ticks} yTicks={[0, 20, 40]} xLabel="time, ms" yLabel="integral term, duty">
        <path className="fg-guide" d={`M${low.x} ${py(low, 1)} H${low.x + low.w}`} />
        <text className="fg-text" x={low.x + low.w} y={py(low, 1) - 8} textAnchor="end">the output limit, 1</text>
        <path className="fg-line" d={linePath(low, INT_FREE)} />
        <path className="fg-line fg-line--accent" d={linePath(low, INT_CLAMP)} />
      </Axes>
    </svg>
  )
}
