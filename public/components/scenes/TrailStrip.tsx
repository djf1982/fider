import React from "react"
import { cx } from "./geometry"

export type TrailSpot = "forest" | "campsite" | "hut" | "meadow" | "summit"

export interface TrailPlace {
  spot: TrailSpot
  /** The signpost's text. Short: it is set in small caps on a little board. */
  label: string
}

/* ─── TrailStrip ────────────────────────────────────────────────────────────
 * The engraved valley along the bottom of every page hero. It is one long
 * panorama (forest → campsite → hut → meadow → summit) drawn in the home trail
 * hero's line style; each page shows a 1240-unit window of it with a signpost
 * naming the page (`src/lib/trailStops.ts` says which window). Line art is
 * `currentColor` (cobalt-800), so it follows the theme. Decorative: aria-hidden.
 * Only the flag and campfire smoke move, via the shared `.trail-*` classes,
 * which `prefers-reduced-motion` stops.
 * ──────────────────────────────────────────────────────────────────────── */

const W = 6440
const VIEW_W = 1240
const VIEW_H = 160
/**
 * Extra panorama either side of a spot's window. The hero is full-bleed, so on
 * a wide screen the strip shows more valley rather than zooming in (and
 * cropping its top). Narrower screens crop it away, as `slice` always did.
 */
const PAD = 380

/** Left edge of each spot's window, and where its signpost stands. */
const SPOTS: Record<TrailSpot, { x: number; sign: number }> = {
  forest: { x: 0, sign: 540 },
  campsite: { x: 1300, sign: 1860 },
  hut: { x: 2600, sign: 3200 },
  meadow: { x: 3900, sign: 4500 },
  summit: { x: 5200, sign: 5720 },
}

const groundY = (x: number) => 119 + 3 * Math.sin(x / 260)

function line(f: (x: number) => number, step = 40) {
  let d = ""
  for (let x = -PAD; x <= W + PAD; x += step) d += `L${x} ${f(x).toFixed(1)} `
  return d
}
const area = (f: (x: number) => number) => `M${-PAD} ${VIEW_H} ${line(f)}L${W + PAD} ${VIEW_H} Z`

const FAR = area((x) => 58 + 16 * Math.sin(x / 290) + 9 * Math.sin(x / 83 + 2) + ((x / 40) % 2) * 4)
const NEAR = area((x) => 92 + 8 * Math.sin(x / 170 + 1) + 5 * Math.sin(x / 53))
const GROUND = area(groundY)
const TRACK = `M${line((x) => 141 + 2.5 * Math.sin(x / 380)).slice(1)}`
const PEAK = "M5640 124 L5800 64 L5850 76 L5920 22 L6000 66 L6060 52 L6240 124 Z"

const MEADOW = (() => {
  // Eases up out of the ground at each end, so it has no hard edge.
  let d = "M3860 160 L3860 121 C3900 121 3910 104 3940 103 "
  for (let x = 3960; x <= 5240; x += 40) d += `L${x} ${(102 + 5 * Math.sin(x / 230)).toFixed(1)} `
  return `${d}C5290 104 5300 121 5340 121 L5340 160 Z`
})()
const HEDGES = [4180, 4420, 4640, 4800, 4990, 5150]
  .map((x) => `M${x} ${(114 + 5 * Math.sin(x / 230)).toFixed(1)} q14 -18 30 -8 q12 -14 26 0 q10 4 8 12 Z`)
  .join(" ")

const PINE = [
  [20, 0],
  [25, 14],
  [22, 14],
  [29, 30],
  [25, 30],
  [33, 48],
  [28, 48],
  [37, 68],
  [31, 68],
  [40, 86],
  [22, 86],
  [22, 100],
  [18, 100],
  [18, 86],
  [0, 86],
  [9, 68],
  [3, 68],
  [12, 48],
  [7, 48],
  [15, 30],
  [11, 30],
  [18, 14],
  [15, 14],
]
function pine(x: number, base: number, h: number) {
  const w = h * 0.42
  return `M${PINE.map(([px, py]) => `${(x - w / 2 + (px / 40) * w).toFixed(1)} ${(base - h + (py / 100) * h).toFixed(1)}`).join(" L")} Z `
}

/** Gaps in the tree line: the campsite, the hut, the open meadow. */
const CLEARINGS = [
  [1880, 2200],
  [3260, 3400],
  [3940, 5260],
]
const BIG_PINES = [
  [160, 80],
  [640, 104],
  [706, 80],
  [905, 118],
  [970, 90],
  [1240, 84],
  [2290, 96],
  [3440, 100],
  [3492, 76],
  [4330, 74],
  [5070, 88],
  [5520, 92],
  [6300, 88],
]

/** The tree line and big pines inside one window (only what can be seen). */
const treeCache = new Map<number, { trees: string; big: string }>()
function treesFor(x0: number) {
  const hit = treeCache.get(x0)
  if (hit) return hit
  let trees = ""
  for (let n = Math.floor((x0 - PAD - 200) / 19); n <= Math.ceil((x0 + VIEW_W + PAD + 200) / 19); n++) {
    const x = n * 19 + ((n * 53) % 11)
    if (x < -PAD || x > W + PAD || CLEARINGS.some(([a, b]) => x > a && x < b)) continue
    trees += pine(x, groundY(x) + 2, 26 + ((n * 37) % 22))
  }
  const big = BIG_PINES.filter(([x]) => x > x0 - PAD - 100 && x < x0 + VIEW_W + PAD + 100)
    .map(([x, h]) => pine(x, groundY(x) + 3, h))
    .join("")
  const out = { trees, big }
  treeCache.set(x0, out)
  return out
}

export interface TrailStripProps extends TrailPlace {
  className?: string
}

export function TrailStrip({ spot, label, className }: TrailStripProps) {
  const { x: x0, sign } = SPOTS[spot]
  const { trees, big } = treesFor(x0)
  const text = label.toUpperCase()
  const board = Math.round(text.length * 7.4 + 18)
  const signY = groundY(sign).toFixed(1)

  return (
    <div className={cx("sc-deco sc-ink", className)} aria-hidden="true">
      <svg viewBox={`${x0 - PAD} 0 ${VIEW_W + 2 * PAD} ${VIEW_H}`} preserveAspectRatio="xMidYMax slice" className="sc-svg" focusable="false">
        <defs>
          <pattern id="strip-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth=".9" />
          </pattern>
          <pattern id="strip-grass" width="26" height="12" patternUnits="userSpaceOnUse">
            <path d="M3 12 L5 5 M7 12 L7 6 M10 12 L13 7 M18 6 L19 1" stroke="currentColor" strokeWidth=".9" strokeOpacity=".3" fill="none" />
          </pattern>
          <linearGradient id="strip-fade" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#000" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id="strip-mask" maskUnits="userSpaceOnUse" x={-PAD} y="0" width={W + 2 * PAD} height={VIEW_H}>
            <rect x={-PAD} width={W + 2 * PAD} height={VIEW_H} fill="url(#strip-fade)" />
          </mask>
        </defs>

        {/* Distance: the hills and the tree line fade into the panel. The summit
            stands clear of the fade, so its peak and flag stay sharp. */}
        <g mask="url(#strip-mask)">
          <path d={FAR} fill="url(#strip-hatch)" fillOpacity=".22" stroke="currentColor" strokeOpacity=".3" />
        </g>
        <path d={PEAK} className="sc-fill-paper-100" />
        <path d={PEAK} fill="url(#strip-hatch)" fillOpacity=".5" stroke="currentColor" strokeOpacity=".75" strokeWidth="1.2" strokeLinejoin="round" />
        <path
          d="M5920 22 L5898 40 L5910 37 L5920 46 L5931 37 L5944 41 Z"
          className="sc-fill-paper-50"
          stroke="currentColor"
          strokeOpacity=".75"
          strokeLinejoin="round"
        />
        <path d="M5920 22 V2" stroke="currentColor" strokeWidth="1.4" />
        <path className="trail-flag" d="M5921 3 L5942 8 L5921 14 Z" fill="currentColor" fillOpacity=".85" />
        <g mask="url(#strip-mask)">
          <path d={NEAR} fill="url(#strip-hatch)" fillOpacity=".34" stroke="currentColor" strokeOpacity=".4" />
          <path d={trees} fill="url(#strip-hatch)" fillOpacity=".55" stroke="currentColor" strokeOpacity=".5" strokeWidth=".8" />
        </g>

        {/* The meadow and its hedgerows. */}
        <path d={MEADOW} className="sc-fill-paper-200" stroke="currentColor" strokeOpacity=".4" />
        <path d="M3960 112 C4300 108 4700 116 5240 110 M3960 118 C4400 115 4800 121 5240 117" fill="none" stroke="currentColor" strokeOpacity=".18" />
        <path d={HEDGES} fill="url(#strip-hatch)" fillOpacity=".7" stroke="currentColor" strokeOpacity=".6" />

        {/* The campsite: two tents, a fire and a flag. */}
        <g transform="translate(1960 121)" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
          <path d="M-34 0 L0 -42 L34 0 Z" fill="url(#strip-hatch)" />
          <path d="M-6 0 L0 -20 L6 0 Z" fill="currentColor" />
          <path d="M48 0 L86 -54 L124 0 Z" fill="url(#strip-hatch)" />
          <path d="M79 0 L86 -26 L94 0 Z" fill="currentColor" />
          <path d="M140 0 L162 -12 M162 0 L140 -12" fill="none" />
          <path d="M151 -10 C144 -18 150 -24 151 -30 C154 -22 158 -18 151 -10 Z" fill="currentColor" fillOpacity=".7" />
          <path className="trail-smoke" d="M151 -36 c-8 -10 8 -18 0 -28" fill="none" strokeOpacity=".45" />
          <path d="M200 0 V-72" fill="none" strokeWidth="1.6" />
          <path className="trail-flag" d="M201 -71 L230 -64 L201 -56 Z" fill="currentColor" fillOpacity=".85" />
        </g>

        {/* The scout hut. */}
        <g transform="translate(3330 121)" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
          <path d="M24 -56 V-80 H32 V-50" className="sc-fill-paper-200" />
          <path d="M-40 0 V-44 H40 V0 Z" className="sc-fill-paper-200" />
          <path d="M-50 -42 L0 -78 L50 -42 Z" fill="url(#strip-hatch)" />
          <path d="M-8 0 V-26 H8 V0" fill="currentColor" />
          <path d="M17 -34 H33 V-20 H17 Z M25 -34 V-20 M-33 -34 H-17 V-20 H-33 Z M-25 -34 V-20" className="sc-fill-paper-50" />
        </g>

        <path d={big} fill="url(#strip-hatch)" fillOpacity=".9" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Ground and the footpath. */}
        <path d={GROUND} className="sc-fill-paper-200" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.2" />
        <path d={GROUND} fill="url(#strip-grass)" />
        <path d={TRACK} fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="13" strokeLinecap="round" />
        <path d={TRACK} fill="none" className="sc-stroke-paper-50" strokeWidth="10.5" strokeLinecap="round" />

        {/* The signpost naming this page. */}
        <g transform={`translate(${sign} ${signY})`} stroke="currentColor" strokeLinejoin="round">
          <path d="M0 6 V-46" strokeWidth="1.6" fill="none" />
          <path d={`M0 -40 H${board} L${board + 8} -33 L${board} -26 H0 Z`} className="sc-fill-paper-50" strokeWidth="1.2" />
          <text x="9" y="-29.6" stroke="none" fill="currentColor" fontSize="8.5" fontWeight="600" letterSpacing="1.6" className="sc-mono">
            {text}
          </text>
        </g>
      </svg>
    </div>
  )
}
