import IconMoon from "@fider/assets/images/heroicons-moon.svg"
import IconSun from "@fider/assets/images/heroicons-sun.svg"
import IconDesktop from "@fider/assets/images/heroicons-computer-desktop.svg"
import React, { useEffect, useState } from "react"
import { i18n } from "@lingui/core"
import { Icon } from "./common"
import "./ThemeSwitcher.scss"

// The same switch as the website's ThemeToggle: it cycles system → light →
// dark. "system" follows the device setting. views/base.html reads the same
// key to set the theme before first paint.
export type ThemeChoice = "system" | "light" | "dark"

const STORAGE_KEY = "sw-theme"
const NEXT: Record<ThemeChoice, ThemeChoice> = { system: "light", light: "dark", dark: "system" }
const ICON = { system: IconDesktop, light: IconSun, dark: IconMoon }

const label = (choice: ThemeChoice): string => {
  switch (choice) {
    case "light":
      return i18n._({ id: "theme.light", message: "Light theme" })
    case "dark":
      return i18n._({ id: "theme.dark", message: "Dark theme" })
    default:
      return i18n._({ id: "theme.system", message: "System theme" })
  }
}

const readChoice = (): ThemeChoice => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === "light" || saved === "dark" ? saved : "system"
  } catch {
    return "system"
  }
}

const systemPrefersDark = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches

const apply = (choice: ThemeChoice) => {
  const theme = choice === "system" ? (systemPrefersDark() ? "dark" : "light") : choice
  document.body.setAttribute("data-theme", theme)
  document.documentElement.setAttribute("data-theme", theme)
}

export const ThemeSwitcher = () => {
  // Start at "system" so the server and client render the same markup;
  // the saved choice is read after hydration.
  const [choice, setChoice] = useState<ThemeChoice>("system")

  useEffect(() => {
    setChoice(readChoice())
  }, [])

  useEffect(() => {
    apply(choice)
    if (choice !== "system" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => apply("system")
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [choice])

  const choose = (next: ThemeChoice) => {
    try {
      if (next === "system") {
        window.localStorage.removeItem(STORAGE_KEY)
      } else {
        window.localStorage.setItem(STORAGE_KEY, next)
      }
    } catch {
      // Storage can be blocked; the choice still applies to this page.
    }
    setChoice(next)
  }

  const next = NEXT[choice]
  const title = i18n._({
    id: "theme.switch",
    message: "{current} (switch to {next})",
    values: { current: label(choice), next: label(next).toLowerCase() },
  })

  return (
    <button type="button" onClick={() => choose(next)} aria-label={title} title={title} className="c-themeswitcher">
      <Icon sprite={ICON[choice]} className="c-themeswitcher__icon" />
    </button>
  )
}
