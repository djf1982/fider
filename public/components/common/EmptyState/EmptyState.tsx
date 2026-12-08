import "./EmptyState.scss"

import React from "react"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { Lightbulb } from "@phosphor-icons/react/dist/ssr/Lightbulb"
import { ThumbsUp } from "@phosphor-icons/react/dist/ssr/ThumbsUp"
import { Bell } from "@phosphor-icons/react/dist/ssr/Bell"
import { Button } from "../Button"
import { VStack } from "@fider/components/layout"
import { EmptyScan } from "@fider/components/scenes"
import { IconBadge } from "../IconBadge"

type IllustrationType = "posts" | "votes" | "notifications" | "search"

interface EmptyStateProps {
  illustration: IllustrationType
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}

const icons: Record<Exclude<IllustrationType, "search">, PhosphorIcon> = {
  posts: Lightbulb,
  votes: ThumbsUp,
  notifications: Bell,
}

// An empty result shows the website's binocular scan (EmptyScan); the other
// empty states show an engraved icon.
export const EmptyState: React.FC<EmptyStateProps> = ({ illustration, title, description, action }) => {
  return (
    <div className="c-empty-state">
      <VStack spacing={4} className="c-empty-state__content">
        {illustration === "search" ? <EmptyScan className="c-empty-state__scene" /> : <IconBadge icon={icons[illustration]} className="c-empty-state__badge" />}
        <h3 className="c-empty-state__title">{title}</h3>
        {description && <p className="c-empty-state__description">{description}</p>}
        {action && (
          <Button variant="primary" onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </VStack>
    </div>
  )
}
