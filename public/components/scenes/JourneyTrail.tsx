import React, { useId } from "react"
import { pine, safeId, cx } from "./geometry"
import { SceneDefs, Scout } from "./draw"

/* ─── JourneyTrail ──────────────────────────────────────────────────────────
 * The status journey on a post, drawn in the trail's line style: a footpath
 * past four waymarkers (Open, Planned, In progress, Shipped). The walked
 * stretch is a trodden track; the rest is a faint dotted line. A Scout stands
 * at the current marker, which flies a flag, and the last marker sits under
 * the summit. The labels are HTML below the scene (StatusJourney), so this is
 * decorative: aria-hidden.
 *
 * The viewBox is 520 wide, the journey's max width, and the markers stand
 * 12 units into each of the label grid's four columns (6px gaps), so each
 * marker sits above its label at any width.
 * ──────────────────────────────────────────────────────────────────────── */

const W = 520
const H = 60
const COL = (W - 3 * 6) / 4
export const STATIONS = [0, 1, 2, 3].map((i) => i * (COL + 6) + 12)
const pathY = (x: number) => 48 + 1.6 * Math.sin(x / 38)

function track(x0: number, x1: number) {
  let d = `M${x0} ${pathY(x0).toFixed(1)}`
  for (let x = x0 + 8; x < x1; x += 8) d += ` L${x} ${pathY(x).toFixed(1)}`
  return `${d} L${x1} ${pathY(x1).toFixed(1)}`
}

/** Small pines between the markers, as [x, height]. */
const PINES: Array<[number, number]> = [
  [70, 22],
  [84, 15],
  [206, 18],
  [330, 24],
  [344, 16],
]
/** The summit behind the last marker. */
const PEAK = `M${STATIONS[3] + 4} 52 L${STATIONS[3] + 46} 14 L${STATIONS[3] + 60} 24 L${STATIONS[3] + 74} 10 L${STATIONS[3] + 112} 52 Z`

interface JourneyTrailProps {
  /** The index of the current step, 0 to 3. */
  current: number
  className?: string
}

export function JourneyTrail({ current, className }: JourneyTrailProps) {
  const id = safeId(useId())
  const reached = STATIONS[current]
  const shipped = current === 3

  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" className={cx("sc-block sc-ink c-journey-trail", className)}>
      <defs>
        <SceneDefs id={id} />
      </defs>

      {/* The summit: faint until the idea ships. */}
      <g opacity={shipped ? 1 : 0.35}>
        <path d={PEAK} fill={`url(#${id}-hatch)`} fillOpacity=".5" stroke="currentColor" strokeOpacity=".7" strokeLinejoin="round" />
        <path
          d={`M${STATIONS[3] + 74} 10 L${STATIONS[3] + 66} 18 L${STATIONS[3] + 72} 17 L${STATIONS[3] + 76} 21 L${STATIONS[3] + 80} 17 L${
            STATIONS[3] + 85
          } 19 Z`}
          className="sc-fill-surface"
          stroke="currentColor"
          strokeOpacity=".7"
          strokeLinejoin="round"
        />
      </g>

      {PINES.map(([x, h]) => (
        <path
          key={x}
          d={pine(x, pathY(x) - 3, h)}
          fill={`url(#${id}-hatch)`}
          stroke="currentColor"
          strokeWidth=".9"
          strokeLinejoin="round"
          opacity={x < reached ? 0.9 : 0.35}
        />
      ))}

      {/* The way ahead, then the trodden track up to the current marker. */}
      <path
        d={track(reached, STATIONS[3])}
        fill="none"
        stroke="currentColor"
        strokeOpacity=".35"
        strokeWidth="1.4"
        strokeDasharray="1.5 5"
        strokeLinecap="round"
      />
      <path d={track(0, reached)} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" />
      <path d={track(0, reached)} fill="none" className="sc-stroke-surface" strokeWidth="4.6" strokeLinecap="round" />

      {STATIONS.map((x, i) => {
        const y = pathY(x)
        const isCurrent = i === current
        return (
          <g key={x} opacity={i > current ? 0.4 : 1} stroke="currentColor" strokeLinejoin="round">
            <path d={`M${x} ${y + 2} V${y - (isCurrent ? 40 : 26)}`} strokeWidth="1.6" fill="none" />
            <path d={`M${x} ${y - 24} H${x + 16} L${x + 21} ${y - 20} L${x + 16} ${y - 16} H${x} Z`} className="sc-fill-surface" strokeWidth="1.1" />
            {i <= current && (
              <path d={`M${x} ${y - 24} H${x + 16} L${x + 21} ${y - 20} L${x + 16} ${y - 16} H${x} Z`} fill={`url(#${id}-hatch)`} strokeWidth="1.1" />
            )}
            {isCurrent && (
              <path
                className="trail-flag"
                d={`M${x + 1} ${y - 39} L${x + 18} ${y - 35} L${x + 1} ${y - 31} Z`}
                fill="currentColor"
                fillOpacity=".85"
                stroke="none"
              />
            )}
          </g>
        )
      })}

      {/* A Scout waits at the current marker. */}
      <g transform={`translate(${reached + 24} ${pathY(reached + 32) - 19.5}) scale(.44)`}>
        <Scout leader hatch={`${id}-hatch`} />
      </g>
    </svg>
  )
}
