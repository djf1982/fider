import React from "react"
import { Trans } from "@lingui/react/macro"
import { useSoundEnabled } from "@fider/hooks"
import { Icon } from "./common"
import IconVolumeOn from "@fider/assets/images/heroicons-volume-on.svg"
import IconVolumeOff from "@fider/assets/images/heroicons-volume-off.svg"
import { SLACK_COMMUNITY_URL } from "@fider/services/scoutworksLinks"
import { FooterRidge } from "./scenes"
import "./Footer.scss"

// Site footer, as on the Scoutworks website: a dark band whose top edge is
// the mountain ridge, where two Scouts climb to the summit cairn.
export const Footer = () => {
  const [soundEnabled, setSoundEnabled] = useSoundEnabled()

  return (
    <footer id="c-footer">
      <FooterRidge className="c-footer__ridge" />
      <div className="container c-footer__inner">
        <span>© {new Date().getFullYear()} Scoutworks</span>
        <nav className="c-footer__links">
          <a href="https://scoutworks.app">
            <Trans id="footer.website">Website</Trans>
          </a>
          <a href={SLACK_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
            <Trans id="footer.community">Slack community</Trans>
          </a>
          <a href="https://uptime.scoutworks.app/status/scoutworks">
            <Trans id="footer.status">System status</Trans>
          </a>
          <button type="button" className="c-footer__sound" aria-pressed={soundEnabled} onClick={() => setSoundEnabled(!soundEnabled)}>
            <Icon sprite={soundEnabled ? IconVolumeOn : IconVolumeOff} className="c-footer__sound-icon" />
            {soundEnabled ? <Trans id="footer.sound.on">Sound on</Trans> : <Trans id="footer.sound.off">Sound off</Trans>}
          </button>
        </nav>
      </div>
    </footer>
  )
}
