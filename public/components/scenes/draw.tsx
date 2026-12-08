import React from "react"

/**
 * The defs and the Scout figure shared by the line-art scenes (ported from the Scoutworks website, WEBSITE-STYLE-GUIDE §2.7).
 * Geometry helpers are in `geometry.ts`.
 */

/** The trail's hatch (sparse, 35°) and dense hatch (−25°), and its grass, as one `<defs>` group. */
export function SceneDefs({ id }: { id: string }) {
  return (
    <>
      <pattern id={`${id}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth=".9" />
      </pattern>
      <pattern id={`${id}-dense`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
        <line x1="0" y1="0" x2="0" y2="3" stroke="currentColor" strokeWidth="1" />
      </pattern>
      <pattern id={`${id}-grass`} width="26" height="12" patternUnits="userSpaceOnUse">
        <path d="M3 12 L5 5 M7 12 L7 6 M10 12 L13 7 M18 6 L19 1" stroke="currentColor" strokeWidth=".9" strokeOpacity=".3" fill="none" />
      </pattern>
    </>
  )
}

/**
 * A Scout, 40 × 44 at scale 1 with the feet at y = 44, as on the home trail.
 * The leader wears the campaign hat and carries a stick. `walking` swings the legs.
 */
export function Scout({ leader, walking, hatch }: { leader?: boolean; walking?: boolean; hatch: string }) {
  return (
    <g stroke="currentColor" strokeLinecap="round">
      <line className={walking ? "scene-leg" : undefined} x1="20" y1="26" x2={walking ? 20 : 18} y2="44" strokeWidth="3.4" />
      <line className={walking ? "scene-leg scene-leg-b" : undefined} x1="20" y1="26" x2={walking ? 20 : 22} y2="44" strokeWidth="3.4" />
      <rect x="4" y="7" width="13" height="20" rx="3" fill={`url(#${hatch})`} strokeWidth="1.4" />
      <path d="M17 8 L23 8 L25 27 L15 27 Z" fill="currentColor" />
      <circle cx="20" cy="4" r="4.4" fill="currentColor" stroke="none" />
      <path d="M16.5 8.5 L23.5 8.5 L20 15 Z" className="sc-fill-accent" stroke="none" />
      <line x1="23" y1="12" x2={leader ? 31 : 29} y2={leader ? 20 : 22} strokeWidth="2.4" />
      {leader && (
        <>
          <path d="M11 0 H29" strokeWidth="1.8" />
          <path d="M15.5 0 C15.5 -4 17 -6.5 20 -6.5 C23 -6.5 24.5 -4 24.5 0 Z" fill="currentColor" stroke="none" />
          <line x1="30" y1="2" x2="34" y2="44" strokeWidth="1.6" />
        </>
      )}
    </g>
  )
}
