import "./Error404.page.scss"

import { Trans } from "@lingui/react/macro"
import React from "react"
import { LostCompass, LostTrail } from "@fider/components/scenes"
import { ErrorPageWrapper } from "./components/ErrorPageWrapper"

// The website's 404: a compass whose needle hunts for north, and a footpath
// that runs out at a loose signpost.
const Error404 = () => {
  return (
    <ErrorPageWrapper
      id="p-error404"
      showHomeLink={true}
      art={<LostCompass className="p-error404__compass" />}
      foot={<LostTrail className="p-error404__trail" />}
    >
      <h1 className="text-display">
        <Trans id="error.pagenotfound.title">Page not found</Trans>
      </h1>
      <p>
        <Trans id="error.pagenotfound.text">The link you clicked may be broken or the page may have been removed.</Trans>
      </p>
    </ErrorPageWrapper>
  )
}

export default Error404
