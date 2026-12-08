import React, { useId, CSSProperties } from "react"
import { area, edge, pine, safeId, treeline, cx } from "./geometry"
import { SceneDefs } from "./draw"

/* ─── EmptyScan ─────────────────────────────────────────────────────────────
 * For an empty result: a faint valley, with a pair of binocular lenses panning
 * across it and showing it sharp inside. Used by the help-centre search and the
 * changelog filters when nothing matches. Decorative: aria-hidden; the words
 * beside it say what happened.
 * ──────────────────────────────────────────────────────────────────────── */

const W = 560
const H = 170
const ground = (x: number) => 134 + 4 * Math.sin(x / 80)
const FAR = area((x) => 64 + 13 * Math.sin(x / 60) + 7 * Math.sin(x / 19 + 1), 0, W, H)
const TREES = treeline(-10, W + 10, (x) => 106 + 3 * Math.sin(x / 50), {
  seed: 3,
  gaps: [
    [180, 300],
    [390, 470],
  ],
})
const BIG = pine(36, ground(36) + 3, 82) + pine(76, ground(76) + 3, 58) + pine(340, ground(340) + 3, 72) + pine(530, ground(530) + 3, 86)
const GROUND = area(ground, 0, W, H)
const GROUND_EDGE = edge(ground, 0, W)
const PATH = "M-10 158 C140 152 280 162 570 154"
/** Two lenses side by side; the group pans along the valley (`--scan-*` in px of this viewBox). */
const LENSES: Array<[number, number]> = [
  [72, 86],
  [140, 86],
]
const R = 42

export function EmptyScan({ className }: { className?: string }) {
  const id = safeId(useId())
  const scan = { "--scan-mid": "210px", "--scan-end": "360px" } as CSSProperties
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" className={cx("sc-block sc-ink", className)}>
      <defs>
        <SceneDefs id={id} />
        <g id={`${id}-land`}>
          <path d={FAR} fill={`url(#${id}-hatch)`} fillOpacity=".28" stroke="currentColor" strokeOpacity=".35" />
          <path d={TREES} fill={`url(#${id}-dense)`} fillOpacity=".7" stroke="currentColor" strokeOpacity=".5" strokeWidth=".8" />
          <path d="M180 170 L180 112 C210 106 270 104 300 110 L300 170 Z" className="sc-fill-paper-200" stroke="currentColor" strokeOpacity=".4" />
          {/* The scout hut. */}
          <g transform="translate(430 114)" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
            <path d="M22 -42 V-56 H28 V-36" className="sc-fill-paper-200" />
            <path d="M-30 0 V-31 H30 V0 Z" className="sc-fill-paper-200" />
            <path d="M-37 -29 L0 -55 L37 -29 Z" fill={`url(#${id}-hatch)`} />
            <path d="M-6 0 V-18 H6 V0" fill="currentColor" />
          </g>
          <path d={BIG} fill={`url(#${id}-dense)`} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d={GROUND} className="sc-fill-paper-200" />
          <path d={GROUND_EDGE} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.2" />
          <path d={GROUND} fill={`url(#${id}-grass)`} />
          <path d={PATH} fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="12" strokeLinecap="round" />
          <path d={PATH} fill="none" className="sc-stroke-paper-50" strokeWidth="9.5" strokeLinecap="round" />
        </g>
        <mask id={`${id}-lens`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect width={W} height={H} fill="#000" />
          <g className="scene-scan" style={scan} fill="#fff">
            {LENSES.map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r={R} />
            ))}
          </g>
        </mask>
      </defs>

      <use href={`#${id}-land`} opacity=".22" />
      <use href={`#${id}-land`} mask={`url(#${id}-lens)`} />
      <g className="scene-scan" style={scan} fill="none" stroke="currentColor">
        {LENSES.map(([cx, cy]) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r={R} strokeWidth="2" />
            <circle cx={cx} cy={cy} r={R - 6} strokeOpacity=".4" strokeDasharray="2 5" />
            <path d={`M${cx - 9} ${cy} H${cx + 9} M${cx} ${cy - 9} V${cy + 9}`} strokeOpacity=".5" />
          </g>
        ))}
      </g>
    </svg>
  )
}
