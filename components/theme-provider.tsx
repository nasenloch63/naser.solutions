"use client"

import type * as React from "react"
import { createContext, useContext, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { applyTheme, nextThemeBoundary, parseThemeOverride, scheduledTheme, THEME_OVERRIDE_KEY, type Theme, type ThemeOverride } from "@/lib/theme"

interface ThemeContextType {
  theme: Theme
  toggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light")
  const toggleVersion = useRef(0)
  const activeTransition = useRef<ViewTransition | null>(null)
  const preference = useRef<ThemeOverride | null>(null)

  useEffect(() => {
    let timeout: number
    function syncTheme() {
      const now = new Date()
      try {
        preference.current = parseThemeOverride(sessionStorage.getItem(THEME_OVERRIDE_KEY), now)
      } catch {}
      if (preference.current && preference.current.expiresAt <= now.getTime()) preference.current = null
      const next = preference.current?.theme ?? scheduledTheme(now.getHours())
      setTheme(next)
      applyTheme(next)
      window.clearTimeout(timeout)
      const boundary = Math.min(nextThemeBoundary(now).getTime(), preference.current?.expiresAt ?? Infinity)
      timeout = window.setTimeout(syncTheme, boundary - now.getTime())
    }
    syncTheme()
    window.addEventListener("focus", syncTheme)
    document.addEventListener("visibilitychange", syncTheme)
    return () => {
      window.clearTimeout(timeout)
      document.documentElement.removeAttribute("data-theme-reveal")
      window.removeEventListener("focus", syncTheme)
      document.removeEventListener("visibilitychange", syncTheme)
    }
  }, [])

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement
    const currentTheme = (activeTransition.current && preference.current?.theme) ?? (root.classList.contains("dark") ? "dark" : "light")
    const newTheme: Theme = currentTheme === "light" ? "dark" : "light"
    const override: ThemeOverride = { theme: newTheme, expiresAt: nextThemeBoundary(new Date()).getTime() }
    preference.current = override
    try { sessionStorage.setItem(THEME_OVERRIDE_KEY, JSON.stringify(override)) } catch {}

    const version = ++toggleVersion.current
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const commit = () => {
      if (version !== toggleVersion.current) return
      flushSync(() => {
        applyTheme(newTheme)
        setTheme(newTheme)
      })
    }

    if (activeTransition.current) {
      activeTransition.current.skipTransition()
      activeTransition.current = null
      root.removeAttribute("data-theme-reveal")
    }

    if (reduced || !document.startViewTransition) {
      commit()
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = bounds.left + bounds.width / 2
    const y = bounds.top + bounds.height / 2
    const radius = Math.hypot(Math.max(x, root.clientWidth - x), Math.max(y, root.clientHeight - y))
    root.style.setProperty("--reveal-origin", `${x}px ${y}px`)
    root.style.setProperty("--reveal-radius", `${Math.ceil(radius)}px`)
    root.setAttribute("data-theme-reveal", "")

    try {
      const transition = document.startViewTransition(commit)
      activeTransition.current = transition
      void transition.ready.catch(() => {})
      void transition.finished
        .catch(() => {})
        .finally(() => {
          if (activeTransition.current === transition) {
            activeTransition.current = null
            root.removeAttribute("data-theme-reveal")
          }
        })
    } catch {
      root.removeAttribute("data-theme-reveal")
      commit()
    }
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
