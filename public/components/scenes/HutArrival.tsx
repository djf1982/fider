import React, { useId } from "react"
import { area, edge, pine, safeId, treeline, cx } from "./geometry"
import { SceneDefs, Scout } from "./draw"

/* ─── HutArrival ────────────────────────────────────────────────────────────
 * For signing in: a Scout has walked the path and stands at the open door of
 * the scout hut. "You're nearly in." Same hut as the trail strip, in the same
 * line style. Decorative: aria-hidden; the words below it say what to do.
 * It sits on a white card, so its fills use the card surface.
 * ──────────────────────────────────────────────────────────────────────── */

const W = 320
const H = 96
const ground = (x: number) => 85 + 1.5 * Math.sin(x / 50)
const far = (x: number) => 50 + 8 * Math.sin(x / 40) + 4 * Math.sin(x / 13 + 1)
const FAR = area(far, 0, W, H, 10)
const FAR_EDGE = edge(far, 0, W, 10)
const TREES = treeline(-10, W + 10, (x) => 76 + 2 * Math.sin(x / 30), { seed: 2, min: 12, vary: 10, step: 11, gaps: [[150, 262]] })
const GROUND = area(ground, 0, W, H, 10)
const GROUND_EDGE = edge(ground, 0, W, 10)
const BIG = pine(36, ground(36) + 2, 60) + pine(62, ground(62) + 2, 42) + pine(288, ground(288) + 2, 56) + pine(308, ground(308) + 2, 36)
const PATH = "M-8 93 C50 92 110 95 150 90 C166 88 180 87 190 86.5"
const HUT_X = 222

export function HutArrival({ className }: { className?: string }) {
  const id = safeId(useId())
  const base = ground(HUT_X)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" className={cx("sc-ink", className)}>
      <defs>
        <SceneDefs id={id} />
      </defs>
      <path d={FAR} fill={`url(#${id}-hatch)`} fillOpacity=".2" />
      <path d={FAR_EDGE} fill="none" stroke="currentColor" strokeOpacity=".25" />
      <path d={TREES} fill={`url(#${id}-dense)`} fillOpacity=".45" stroke="currentColor" strokeOpacity=".35" strokeWidth=".7" />

      {/* The scout hut, its door open and smoke from the chimney. */}
      <g
        transform={`translate(${HUT_X} ${base.toFixed(1)}) scale(.86)`}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        style={{ "--smoke-rise": "-22px" } as React.CSSProperties}
      >
        <path className="trail-smoke" d="M28 -84 c-6 -6 6 -11 0 -17" fill="none" strokeOpacity=".5" strokeLinecap="round" />
        <path d="M24 -56 V-80 H32 V-50" className="sc-fill-surface" />
        <path d="M-40 0 V-44 H40 V0 Z" className="sc-fill-surface" />
        <path d="M-50 -42 L0 -78 L50 -42 Z" className="sc-fill-surface" />
        <path d="M-50 -42 L0 -78 L50 -42 Z" fill={`url(#${id}-hatch)`} />
        <path d="M-8 0 V-26 H8 V0" fill="currentColor" />
        <path d="M-8 0 V-26 L-16 -23 V2 Z" className="sc-fill-surface" />
        <path d="M17 -34 H33 V-20 H17 Z M25 -34 V-20 M-33 -34 H-17 V-20 H-33 Z M-25 -34 V-20" className="sc-fill-surface" />
      </g>

      <path d={BIG} fill={`url(#${id}-hatch)`} fillOpacity=".8" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d={GROUND} className="sc-fill-surface" />
      <path d={GROUND} fill={`url(#${id}-grass)`} />
      <path d={GROUND_EDGE} fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.1" />
      <path d={PATH} fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="9" strokeLinecap="round" />
      <path d={PATH} fill="none" className="sc-stroke-surface" strokeWidth="6.5" strokeLinecap="round" />

      {/* The Scout at the door. */}
      <g transform={`translate(${HUT_X - 76} ${(ground(HUT_X - 58) - 44 * 0.92 + 1).toFixed(1)}) scale(.92)`}>
        <Scout hatch={`${id}-hatch`} />
      </g>
    </svg>
  )
}
