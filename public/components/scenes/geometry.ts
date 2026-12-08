/**
 * Geometry shared by the line-art scenes. Ported from the Scoutworks website
 * (src/components/scenes/geometry.ts, WEBSITE-STYLE-GUIDE §2.7).
 * Everything is drawn in `currentColor`, so a scene follows the theme: cobalt-800
 * on the paper surfaces, the inverse ink on the dark panels.
 */

/** The trail's pine silhouette, in a 40 × 100 box. */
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

/** One pine `h` tall, standing on `base` and centred on `x`. */
export function pine(x: number, base: number, h: number) {
  const w = h * 0.42
  return `M${PINE.map(([px, py]) => `${(x - w / 2 + (px / 40) * w).toFixed(1)} ${(base - h + (py / 100) * h).toFixed(1)}`).join(" L")} Z `
}

/** A tree line from `x0` to `x1` along `base(x)`, with gaps left open. Deterministic, so it prerenders. */
export function treeline(
  x0: number,
  x1: number,
  base: (x: number) => number,
  { seed = 1, min = 18, vary = 16, step = 13, gaps = [] as Array<[number, number]> } = {}
) {
  let d = ""
  for (let n = 1, x = x0; x < x1; n++, x += step) {
    const at = x + ((n * 53 * seed) % 7)
    if (gaps.some(([a, b]) => at > a && at < b)) continue
    d += pine(at, base(at) + 2, min + ((n * 37 * seed) % vary))
  }
  return d
}

/** `L x y` steps along `f` from `x0` to `x1`. */
export function along(f: (x: number) => number, x0: number, x1: number, step = 20) {
  let d = ""
  for (let x = x0; x <= x1; x += step) d += `L${x} ${f(x).toFixed(1)} `
  return d
}

/** The area under `f`, closed at `bottom`. */
export function area(f: (x: number) => number, x0: number, x1: number, bottom: number, step = 20) {
  return `M${x0} ${bottom} ${along(f, x0, x1, step)}L${x1} ${bottom} Z`
}

/** Pattern ids must be unique per page; `useId` gives `:r1:`, which `url(#…)` can't take. */
export const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, "")

/** Just the top line of `area(f, …)`, for stroking without the box's sides and bottom. */
export function edge(f: (x: number) => number, x0: number, x1: number, step = 20) {
  return `M${along(f, x0, x1, step).slice(1)}`
}
/** Joins class names, skipping empty ones. */
export const cx = (...names: Array<string | undefined | false>) => names.filter(Boolean).join(" ")
