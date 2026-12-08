import React, { useId } from "react"
import { area, edge, pine, safeId, treeline } from "./geometry"
import { SceneDefs, Scout } from "./draw"

/* ─── LostTrail ─────────────────────────────────────────────────────────────
 * The 404's foot: the footpath runs out, a dotted trail wanders off towards a
 * question mark, the signpost's second board has come loose, and two Scouts
 * look one way and then the other. Takes the place of the trail strip
 * (`<PageHero foot>`), in the same line style. Decorative: aria-hidden.
 * ──────────────────────────────────────────────────────────────────────── */

const W = 1240
const H = 200
const ground = (x: number) => 156 + 3 * Math.sin(x / 90)
const FAR = area((x) => 96 + 14 * Math.sin(x / 80) + 8 * Math.sin(x / 26 + 1), 0, W, H)
const TREES = treeline(-10, W + 10, (x) => 124 + 4 * Math.sin(x / 60), { gaps: [[500, 780]] })
const BIG = pine(300, ground(300) + 3, 104) + pine(352, ground(352) + 3, 76) + pine(960, ground(960) + 3, 92) + pine(1010, ground(1010) + 3, 66)
const GROUND = area(ground, 0, W, H)
const GROUND_EDGE = edge(ground, 0, W)
const PATH = "M-10 180 C160 176 360 184 610 176"
const LOST = "M622 175 C660 172 690 164 730 166 S790 180 830 172 S890 158 930 164"

export function LostTrail({ className }: { className?: string }) {
  const id = safeId(useId())
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="sc-svg sc-ink" focusable="false">
        <defs>
          <SceneDefs id={id} />
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" />
            <stop offset=".6" stopColor="#fff" />
          </linearGradient>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill={`url(#${id}-fade)`} />
          </mask>
        </defs>

        <g mask={`url(#${id}-mask)`}>
          <path d={FAR} fill={`url(#${id}-hatch)`} fillOpacity=".25" stroke="currentColor" strokeOpacity=".3" />
          <path d={TREES} fill={`url(#${id}-dense)`} fillOpacity=".7" stroke="currentColor" strokeOpacity=".5" strokeWidth=".8" />
        </g>
        <g className="trail-birds" fill="none" stroke="currentColor" strokeOpacity=".6" strokeWidth="1.2">
          <path d="M420 52 q4 -5 8 0 q4 -5 8 0" />
          <path d="M446 42 q3 -4 6 0 q3 -4 6 0" />
        </g>
        <path d={BIG} fill={`url(#${id}-dense)`} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />

        <path d={GROUND} className="sc-fill-paper-200" />
        <path d={GROUND_EDGE} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.2" />
        <path d={GROUND} fill={`url(#${id}-grass)`} />
        <path d={PATH} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="15" strokeLinecap="round" />
        <path d={PATH} fill="none" className="sc-stroke-paper-50" strokeWidth="12" strokeLinecap="round" />
        <path
          d={LOST}
          className="scene-march"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".45"
          strokeWidth="1.6"
          strokeDasharray="3 7"
          strokeLinecap="round"
        />
        <text x="944" y="160" fill="currentColor" fillOpacity=".55" fontFamily="Newsreader, Georgia, serif" fontSize="24">
          ?
        </text>
        <g fill="currentColor" fillOpacity=".3">
          <ellipse cx="160" cy="180" rx="4" ry="2" />
          <ellipse cx="420" cy="181" rx="3" ry="1.5" />
        </g>

        {/* The signpost: one board says 404, the other hangs by a nail. */}
        <g transform="translate(640 176)" stroke="currentColor" strokeLinejoin="round">
          <path d="M0 6 V-68" strokeWidth="1.8" fill="none" />
          <path d="M0 -62 H58 L66 -54 L58 -46 H0 Z" className="sc-fill-paper-50" strokeWidth="1.2" />
          <text x="9" y="-50.6" stroke="none" fill="currentColor" fontSize="9" fontWeight="600" letterSpacing="1.8" className="sc-mono">
            404
          </text>
          <g className="scene-swing">
            <path d="M1 -38 L-50 -32 L-56 -24 L-50 -18 L1 -24 Z" className="sc-fill-paper-50" strokeWidth="1.2" />
            <text
              x="-46"
              y="-23"
              stroke="none"
              fill="currentColor"
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="1.4"
              className="sc-mono"
              transform="rotate(-6 -20 -26)"
            >
              PAGE
            </text>
          </g>
          <circle cx="0" cy="-35" r="1.6" fill="currentColor" />
        </g>

        <g className="scene-look">
          <g transform="translate(500 129) scale(1.05)">
            <Scout hatch={`${id}-hatch`} />
          </g>
        </g>
        <g className="scene-look" style={{ animationDelay: "-2.2s" }}>
          <g transform="translate(530 118) scale(1.32)">
            <Scout leader hatch={`${id}-hatch`} />
          </g>
        </g>
      </svg>
    </div>
  )
}

/** The 404's compass: an engraved rose whose needle keeps hunting for north. */
export function LostCompass({ className }: { className?: string }) {
  const id = safeId(useId())
  return (
    <svg viewBox="0 0 150 150" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <SceneDefs id={id} />
      </defs>
      <g className="sc-ink">
        <circle cx="75" cy="75" r="66" className="sc-fill-paper-50" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="75" cy="75" r="57" fill="none" stroke="currentColor" strokeOpacity=".55" strokeDasharray="2 5" />
        <g stroke="currentColor" strokeOpacity=".6">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={i % 2 ? "M75 15 V19" : "M75 12 V20"} transform={`rotate(${i * 22.5} 75 75)`} />
          ))}
        </g>
        <g fill="currentColor" fontSize="10" fontWeight="600" textAnchor="middle" className="sc-mono">
          <text x="75" y="35">
            N
          </text>
          <text x="75" y="123">
            S
          </text>
          <text x="119" y="79">
            E
          </text>
          <text x="31" y="79">
            W
          </text>
        </g>
        <g className="scene-needle" style={{ transformOrigin: "75px 75px" }}>
          <path d="M75 40 L82 75 L75 110 L68 75 Z" fill={`url(#${id}-hatch)`} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M75 40 L82 75 L68 75 Z" fill="currentColor" />
        </g>
        <circle cx="75" cy="75" r="4" className="sc-fill-paper-50" stroke="currentColor" />
      </g>
    </svg>
  )
}
