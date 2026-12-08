import React from "react"
import { render } from "@testing-library/react"
import { PitchedTent, RoadmapMark, EmptySeat, EmptyCamp } from "./CampScenes"
import { HutArrival } from "./HutArrival"

test("the flag goes up only when the idea is live", () => {
  const { container, rerender } = render(<PitchedTent />)
  expect(container.querySelector(".scene-hoist")).not.toBeNull()
  rerender(<PitchedTent raised={false} />)
  expect(container.querySelector(".scene-hoist")).toBeNull()
})

test("each roadmap stage has its own mark", () => {
  const { container, rerender } = render(<RoadmapMark stage="planned" />)
  expect(container.querySelector(".trail-flag, .scene-flame")).toBeNull()
  rerender(<RoadmapMark stage="started" />)
  expect(container.querySelector(".scene-flame")).not.toBeNull()
  rerender(<RoadmapMark stage="completed" />)
  expect(container.querySelector(".trail-flag")).not.toBeNull()
})

test("the scenes are hidden from screen readers", () => {
  const { container } = render(
    <>
      <RoadmapMark stage="planned" />
      <EmptyCamp />
      <EmptySeat />
      <PitchedTent />
      <HutArrival />
    </>
  )
  const svgs = container.querySelectorAll("svg")
  expect(svgs).toHaveLength(5)
  svgs.forEach((svg) => expect(svg).toHaveAttribute("aria-hidden", "true"))
})
