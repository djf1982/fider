import React from "react"
import { render, screen, act } from "@testing-library/react"
import { Loader } from "./Loader"

beforeEach(() => jest.useFakeTimers())
afterEach(() => jest.useRealTimers())

test("shows the compass after half a second, with a loading label", () => {
  const { container } = render(<Loader />)
  expect(container).toBeEmptyDOMElement()
  act(() => {
    jest.advanceTimersByTime(500)
  })
  expect(screen.getByRole("status")).toHaveTextContent("Loading")
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
})

test("shows its text in place of the hidden label", () => {
  render(<Loader text="Loading preview" />)
  act(() => {
    jest.advanceTimersByTime(500)
  })
  expect(screen.getByRole("status")).toHaveTextContent("Loading preview")
})
