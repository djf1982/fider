import React from "react"
import { Header, TenantLogo } from "@fider/components"
import { useFider } from "@fider/hooks"
import { Trans } from "@lingui/react/macro"

interface ErrorPageWrapperProps {
  id: string
  showHomeLink: boolean
  children?: React.ReactNode
  /** Line art in place of the logo. */
  art?: React.ReactNode
  /** A line-art scene along the foot of the page. */
  foot?: React.ReactNode
}

export const ErrorPageWrapper = (props: ErrorPageWrapperProps) => {
  const fider = useFider()

  return (
    <>
      {fider.session.tenant && <Header />}
      <div id={props.id} className="container page">
        <div className="w-max-7xl mx-auto text-center mt-8">
          {props.art || (
            <div className="h-20 mb-4">
              <TenantLogo size={100} useFiderIfEmpty={true} />
            </div>
          )}
          {props.children}
          {props.showHomeLink && fider.session.tenant && (
            <p className="mt-6">
              <a className="c-button c-button--primary c-button--default" href={fider.settings.baseURL}>
                <Trans id="page.backtosuggestions">Back to all suggestions</Trans>
              </a>
            </p>
          )}
        </div>
      </div>
      {props.foot}
    </>
  )
}
