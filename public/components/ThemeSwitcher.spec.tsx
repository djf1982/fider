import React from "react"
import { render, screen, fireEvent, act } from "@testing-library/react"
import { ThemeSwitcher } from "./ThemeSwitcher"

const setSystemDark = (dark: boolean) => {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: dark && query === "(prefers-color-scheme: dark)",
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }))
}

describe("ThemeSwitcher", () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.body.removeAttribute("data-theme")
  })

  test("follows the system setting when nothing is saved", () => {
    setSystemDark(true)
    render(<ThemeSwitcher />)
    expect(document.body.getAttribute("data-theme")).toBe("dark")
    expect(window.localStorage.getItem("sw-theme")).toBeNull()
  })

  test("cycles system, light, dark and back to system", () => {
    setSystemDark(false)
    render(<ThemeSwitcher />)
    const button = screen.getByRole("button")

    act(() => fireEvent.click(button))
    expect(window.localStorage.getItem("sw-theme")).toBe("light")
    expect(document.body.getAttribute("data-theme")).toBe("light")

    act(() => fireEvent.click(button))
    expect(window.localStorage.getItem("sw-theme")).toBe("dark")
    expect(document.body.getAttribute("data-theme")).toBe("dark")

    act(() => fireEvent.click(button))
    expect(window.localStorage.getItem("sw-theme")).toBeNull()
    expect(document.body.getAttribute("data-theme")).toBe("light")
  })

  test("starts from the saved choice", () => {
    setSystemDark(false)
    window.localStorage.setItem("sw-theme", "dark")
    render(<ThemeSwitcher />)
    expect(document.body.getAttribute("data-theme")).toBe("dark")
  })
})
