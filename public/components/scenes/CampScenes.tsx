import React, { useId } from "react"
import { pine, safeId, cx } from "./geometry"
import { SceneDefs } from "./draw"

/* ─── Camp scenes ───────────────────────────────────────────────────────────
 * Small drawings of the camp, in the trail's line style: the roadmap's column
 * marks, its empty campsite, the campfire with an empty log seat, and the tent
 * that is pitched when an idea goes up. All are decorative (aria-hidden); the
 * words beside them carry the meaning.
 *
 * `knock` names the surface the drawing sits on: "page" (the grey page) or
 * "card" (a white card). Fills in that colour hide the lines behind them.
 * ──────────────────────────────────────────────────────────────────────── */

export type SceneSurface = "page" | "card"
const knockFill = (on: SceneSurface) => (on === "page" ? "sc-fill-page" : "sc-fill-surface")

export type RoadmapStage = "planned" | "started" | "completed"

interface RoadmapMarkProps {
  stage: RoadmapStage
  knock?: SceneSurface
  className?: string
}

/** A column mark for the roadmap: a pitched tent, a campfire, or a summit with a flag. 40 × 36. */
export function RoadmapMark({ stage, knock = "page", className }: RoadmapMarkProps) {
  const id = safeId(useId())
  const fill = knockFill(knock)
  return (
    <svg viewBox="0 0 40 36" aria-hidden="true" focusable="false" className={cx("sc-ink", className)}>
      <defs>
        <SceneDefs id={id} />
      </defs>
      <path d="M1 33.5 H39" stroke="currentColor" strokeOpacity=".45" strokeLinecap="round" />
      {stage === "planned" && (
        <g stroke="currentColor" strokeLinejoin="round">
          <path d="M6 33 L20 9 L34 33 Z" className={fill} strokeWidth="1.3" />
          <path d="M6 33 L20 9 L34 33 Z" fill={`url(#${id}-hatch)`} fillOpacity=".8" stroke="none" />
          <path d="M16 33 L20 21 L24 33 Z" fill="currentColor" stroke="none" />
          <path d="M20 9 V4" strokeWidth="1.3" />
          <path d="M6 33 L2 35 M34 33 L38 35" strokeOpacity=".5" fill="none" />
        </g>
      )}
      {stage === "started" && (
        <g stroke="currentColor" strokeLinecap="round" style={{ "--smoke-rise": "-12px" } as React.CSSProperties}>
          <path d="M9 32 L31 26 M31 32 L9 26" strokeWidth="1.8" fill="none" />
          <path className="scene-flame" d="M20 29 C12 23 16 15 20 8 C23 15 29 21 20 29 Z" fill="currentColor" fillOpacity=".75" stroke="none" />
          <path d="M20 28 C17 25 18 21 20 17 C22 21 23 25 20 28 Z" className={fill} stroke="none" />
          <path className="trail-smoke" d="M20 7 c-3 -3 3 -5 0 -8" fill="none" strokeOpacity=".5" />
        </g>
      )}
      {stage === "completed" && (
        <g stroke="currentColor" strokeLinejoin="round">
          <path d="M2 33 L15 12 L21 19 L26 14 L38 33 Z" className={fill} strokeWidth="1.2" />
          <path d="M2 33 L15 12 L21 19 L26 14 L38 33 Z" fill={`url(#${id}-hatch)`} fillOpacity=".7" stroke="none" />
          <path d="M15 12 L11.5 17.5 L14 17 L16 19.5 L18.5 16.5 L21 19 Z" className={fill} strokeWidth=".9" />
          <path d="M15 12 V1.5" strokeWidth="1.3" fill="none" />
          <path className="trail-flag" d="M15.6 2 L25 4.5 L15.6 7.2 Z" fill="currentColor" fillOpacity=".85" stroke="none" />
        </g>
      )}
    </svg>
  )
}

/** For an empty roadmap column: a faint campsite with nobody in it. The tent is still rolled up and the fire is cold. */
export function EmptyCamp({ knock = "page", className }: { knock?: SceneSurface; className?: string }) {
  const id = safeId(useId())
  const fill = knockFill(knock)
  return (
    <svg viewBox="0 0 220 64" aria-hidden="true" focusable="false" className={cx("sc-ink", className)}>
      <defs>
        <SceneDefs id={id} />
      </defs>
      <path
        d={pine(24, 55, 46) + pine(42, 55, 30) + pine(196, 55, 40)}
        fill={`url(#${id}-hatch)`}
        fillOpacity=".7"
        stroke="currentColor"
        strokeWidth=".9"
        strokeLinejoin="round"
      />
      <path d="M6 54.5 C60 53 150 56 214 54" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.1" />
      {/* The groundsheet, pegged out, with the tent still rolled up on it. */}
      <path d="M70 56 L128 56 L140 47 L84 47 Z" fill="none" stroke="currentColor" strokeOpacity=".7" strokeDasharray="3 3" strokeLinejoin="round" />
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M68 58 L71 53.5 M130 58 L127 53.5 M141 49 L138 45 M83 49 L86 45" strokeWidth="1.2" />
      </g>
      <rect x="94" y="41" width="30" height="8" rx="4" className={fill} stroke="currentColor" strokeWidth="1.1" />
      <rect x="94" y="41" width="30" height="8" rx="4" fill={`url(#${id}-hatch)`} fillOpacity=".8" />
      <path d="M102 41 V49 M116 41 V49" stroke="currentColor" strokeWidth="1.1" />
      {/* The cold fire: a ring of stones round two unlit logs. */}
      <path d="M162 53 L178 49 M178 53 L162 49" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity=".75" />
      <g className={fill} stroke="currentColor" strokeWidth=".9">
        {[156, 162.5, 170, 177.5, 184].map((x, i) => (
          <ellipse key={x} cx={x} cy={i % 2 ? 55.5 : 54} rx="3.4" ry="2.1" />
        ))}
      </g>
    </svg>
  )
}

/** A campfire with an empty log seat beside it: room for one more. Used where nobody has commented or voted yet. */
export function EmptySeat({ knock = "card", className }: { knock?: SceneSurface; className?: string }) {
  const id = safeId(useId())
  const fill = knockFill(knock)
  return (
    <svg viewBox="0 0 140 60" aria-hidden="true" focusable="false" className={cx("sc-ink", className)}>
      <defs>
        <SceneDefs id={id} />
      </defs>
      <path
        d={pine(16, 53, 44) + pine(32, 53, 28) + pine(128, 53, 34)}
        fill={`url(#${id}-hatch)`}
        fillOpacity=".6"
        stroke="currentColor"
        strokeOpacity=".7"
        strokeWidth=".9"
        strokeLinejoin="round"
      />
      <path d="M2 52.5 C40 51 100 54 138 52" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.1" />
      {/* The fire, with smoke going up. */}
      <g stroke="currentColor" strokeLinecap="round" style={{ "--smoke-rise": "-20px" } as React.CSSProperties}>
        <path d="M57 51 L79 44 M79 51 L57 44" strokeWidth="2" fill="none" />
        <path className="scene-flame" d="M68 47 C59 40 64 30 68 21 C72 30 78 39 68 47 Z" fill="currentColor" fillOpacity=".75" stroke="none" />
        <path d="M68 46 C65 42 66 37 68 32 C70 37 71 42 68 46 Z" className={fill} stroke="none" />
        <path className="trail-smoke" d="M68 17 c-5 -5 5 -9 0 -14" fill="none" strokeOpacity=".5" />
      </g>
      <g className={fill} stroke="currentColor" strokeWidth=".9">
        {[55, 61.5, 68, 74.5, 81].map((x, i) => (
          <ellipse key={x} cx={x} cy={i % 2 ? 53.5 : 52} rx="3.3" ry="2" />
        ))}
      </g>
      {/* The empty seat: a log on its side. */}
      <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        <rect x="90" y="42" width="30" height="10" rx="5" className={fill} />
        <rect x="90" y="42" width="30" height="10" rx="5" fill={`url(#${id}-hatch)`} fillOpacity=".85" />
        <ellipse cx="115" cy="47" rx="3.2" ry="5" className={fill} />
        <ellipse cx="115" cy="47" rx="1.3" ry="2.2" fill="none" strokeWidth=".8" />
      </g>
    </svg>
  )
}

interface PitchedTentProps {
  /** Run the flag up the pole once the tent is up. Leave it off while the idea waits for review. */
  raised?: boolean
  knock?: SceneSurface
  className?: string
}

/**
 * The moment an idea goes up: the tent is pitched and then a flag runs up the
 * pole. The motion runs once (about 1.8 s); under reduced motion the scene
 * shows at once, tent up and flag flying.
 */
export function PitchedTent({ raised = true, knock = "card", className }: PitchedTentProps) {
  const id = safeId(useId())
  const fill = knockFill(knock)
  return (
    <svg viewBox="0 0 200 110" aria-hidden="true" focusable="false" className={cx("sc-ink", className)}>
      <defs>
        <SceneDefs id={id} />
      </defs>
      <path
        d={pine(26, 98, 62) + pine(46, 98, 42) + pine(182, 98, 52)}
        fill={`url(#${id}-hatch)`}
        fillOpacity=".6"
        stroke="currentColor"
        strokeOpacity=".7"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M2 97 C60 95 140 99 198 96 L198 110 L2 110 Z" fill={`url(#${id}-grass)`} />
      <path d="M2 97 C60 95 140 99 198 96" fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.2" />
      <g className="scene-pitch" stroke="currentColor" strokeLinejoin="round">
        <path d="M62 97 L100 38 L138 97 Z" className={fill} strokeWidth="1.5" />
        <path d="M62 97 L100 38 L138 97 Z" fill={`url(#${id}-hatch)`} stroke="none" />
        <path d="M91 97 L100 66 L109 97 Z" fill="currentColor" stroke="none" />
        <path d="M100 38 V31" strokeWidth="1.5" />
        <path d="M62 97 L53 101 M138 97 L147 101" strokeOpacity=".55" fill="none" />
      </g>
      <path d="M160 98 V26" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="160" cy="25" r="1.8" fill="currentColor" />
      {raised && (
        <g className="scene-hoist">
          <path className="trail-flag" d="M161 28 L186 33.5 L161 39 Z" fill="currentColor" fillOpacity=".85" />
        </g>
      )}
    </svg>
  )
}
