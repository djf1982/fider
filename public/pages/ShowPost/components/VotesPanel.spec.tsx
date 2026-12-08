import React from "react"
import { render } from "@testing-library/react"
import { FiderContext } from "@fider/services"
import { fiderMock } from "@fider/services/testing"
import { Post } from "@fider/models"
import { VotesPanel } from "./VotesPanel"

const renderPanel = (votesCount: number) =>
  render(
    <FiderContext.Provider value={fiderMock.notAuthenticated()}>
      <VotesPanel post={{ id: 1, number: 1, votesCount } as Post} votes={[]} />
    </FiderContext.Provider>
  )

test("a post with no votes shows the empty seat and an invite to vote", () => {
  const { container } = renderPanel(0)
  expect(container.querySelector(".c-votes-panel__empty")).not.toBeNull()
  expect(container.querySelector(".c-votes-panel__empty-scene")).toHaveAttribute("aria-hidden", "true")
})
