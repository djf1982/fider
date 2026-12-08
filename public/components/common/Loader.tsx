import "./Loader.scss"

import React, { useState } from "react"
import { i18n } from "@lingui/core"
import { useTimeout } from "@fider/hooks"
import { classSet } from "@fider/services"
import { LostCompass } from "@fider/components/scenes"

interface LoaderProps {
  text?: string
  className?: string
}

/** Shows after half a second: the 404's compass, its needle still searching. */
export function Loader(props: LoaderProps) {
  const [show, setShow] = useState(false)

  useTimeout(() => {
    setShow(true)
  }, 500)

  const className = classSet({
    "c-loader": true,
    [props.className || ""]: props.className,
  })

  return show ? (
    <div className={className} role="status">
      <LostCompass className="c-loader__compass" />
      {props.text ? (
        <span className="c-loader__text">{props.text}</span>
      ) : (
        <span className="sr-only">{i18n._({ id: "label.loading", message: "Loading" })}</span>
      )}
    </div>
  ) : null
}
