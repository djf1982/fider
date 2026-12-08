import "./IconBadge.scss"

import React, { useId } from "react"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

interface IconBadgeProps {
  /** A Phosphor icon from "@phosphor-icons/react/dist/ssr/<Name>". */
  icon: PhosphorIcon
  className?: string
}

// The engraved icon plate from the Scoutworks website (WEBSITE-STYLE-GUIDE
// §1.3–1.4): an ink ring with a fine dashed inner ring, holding the icon in
// the trail's line style. The icon is Phosphor's duotone weight with its soft
// fill swapped for a diagonal hatch, so it reads as an outline shaded with
// hatching. The hatch is drawn in the icon's own 256-unit space.
export const IconBadge = (props: IconBadgeProps) => {
  const id = `engrave-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const Icon = props.icon
  const style = { "--engrave-fill": `url(#${id})` } as React.CSSProperties

  return (
    <span className={`c-icon-badge ${props.className || ""}`} style={style} aria-hidden="true">
      <svg width="0" height="0" focusable="false" className="c-icon-badge__defs">
        <defs>
          <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="28" strokeWidth="9" className="c-icon-badge__hatch" />
          </pattern>
        </defs>
      </svg>
      <Icon weight="duotone" className="c-icon-badge__icon" />
    </span>
  )
}
