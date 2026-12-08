import React, { useId } from "react"
import { area, safeId, cx } from "./geometry"
import { SceneDefs, Scout } from "./draw"

/* ─── FooterRidge ───────────────────────────────────────────────────────────
 * Where the trail ends: the top edge of the dark footer is a mountain ridge,
 * and two Scouts climb its path to a cairn and a flag on the summit, then set
 * off again. Sits on the page just above `<footer>`, filled in the footer's
 * own colour so the two meet without a seam. The climb's keyframes
 * (`scene-climb` in scenes.scss) use RIDGE's points, so change both together.
 * Under reduced motion the Scouts are hidden and the rest stays still.
 * Decorative: aria-hidden.
 * ──────────────────────────────────────────────────────────────────────── */

const W = 1440
const RIDGE: Array<[number, number]> = [
  [0, 132],
  [240, 124],
  [420, 118],
  [560, 108],
  [640, 96],
  [700, 82],
  [760, 62],
  [800, 44],
  [830, 30],
  [870, 46],
  [940, 70],
  [1040, 92],
  [1180, 104],
  [1300, 112],
  [1440, 108],
]
const TOP = RIDGE.map(([x, y]) => `${x} ${y}`).join(" L")
const RIDGE_D = `M0 170 L${TOP} L${W} 170 Z`
const EDGE = `M${TOP}`
const FAR = area((x) => 96 - 30 * Math.exp(-(((x - 360) / 120) ** 2)) - 22 * Math.exp(-(((x - 1180) / 90) ** 2)) + 5 * Math.sin(x / 21), 0, W, 170)
const STARS: Array<[number, number]> = [
  [120, 150],
  [300, 146],
  [470, 140],
  [1120, 130],
  [1260, 150],
  [1380, 140],
]

export function FooterRidge({ className }: { className?: string }) {
  const id = safeId(useId())
  return (
    <div className={cx("sc-deco sc-ink", className)} aria-hidden="true">
      <svg viewBox={`0 -40 ${W} 210`} preserveAspectRatio="xMidYMax slice" className="sc-svg" focusable="false">
        <defs>
          <SceneDefs id={id} />
          <pattern id={`${id}-night`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="5" strokeWidth=".8" className="sc-stroke-inverse-fg" />
          </pattern>
        </defs>

        <path d={FAR} fill={`url(#${id}-hatch)`} fillOpacity=".2" stroke="currentColor" strokeOpacity=".3" />
        <path d={RIDGE_D} className="sc-fill-inverse" />
        <path d={RIDGE_D} fill={`url(#${id}-night)`} fillOpacity=".1" />
        <path d={EDGE} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Snow on the summit, a cairn and the flag. */}
        <path d="M830 30 L814 42 L822 41 L830 48 L838 41 L847 44 Z" className="sc-fill-paper-50" />
        <path d="M826 30 h8 l-1 -5 h-6 Z M827 25 h6 l-1 -4 h-4 Z" className="sc-fill-paper-50" stroke="currentColor" />
        <path d="M830 21 V-14" stroke="currentColor" strokeWidth="1.4" />
        <path className="trail-flag" d="M831 -13 L854 -8 L831 -2 Z" fill="currentColor" fillOpacity=".85" />

        <g className="trail-birds" fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.2">
          <path d="M520 30 q4 -5 8 0 q4 -5 8 0" />
          <path d="M546 20 q3 -4 6 0 q3 -4 6 0" />
        </g>

        {/* The signpost, on the far side of the summit. */}
        <g transform="translate(930 108)" className="sc-inverse-fg" stroke="currentColor" strokeLinejoin="round">
          <path d="M0 6 V-30" strokeWidth="1.6" fill="none" strokeOpacity=".8" />
          <path d="M0 -26 H82 L89 -19 L82 -12 H0 Z" className="sc-fill-inverse" strokeWidth="1.2" strokeOpacity=".8" />
          <text x="8" y="-15.8" stroke="none" fill="currentColor" fillOpacity=".85" fontSize="8.5" fontWeight="600" letterSpacing="1.6" className="sc-mono">
            TRAIL END
          </text>
        </g>

        <g className="sc-fill-inverse-fg">
          {STARS.map(([cx, cy], i) => (
            <circle key={cx} className="scene-twinkle" cx={cx} cy={cy} r="1" style={{ animationDelay: `-${i * 0.6}s` }} />
          ))}
        </g>

        {/* Two Scouts on the way up; `scene-climb` walks them along RIDGE. */}
        <g className="scene-climb">
          <g transform="translate(-34 -17.2) scale(.55)">
            <Scout walking hatch={`${id}-hatch`} />
          </g>
          <g transform="translate(-14 -29) scale(.66)">
            <Scout leader walking hatch={`${id}-hatch`} />
          </g>
        </g>
      </svg>
    </div>
  )
}
