"use client"

import type * as React from "react"
import { createContext, useContext, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { applyTheme, nextThemeBoundary, parseThemeOverride, scheduledTheme, THEME_OVERRIDE_KEY, type Theme, type ThemeOverride } from "@/lib/theme"

interface ThemeContextType {
  theme: Theme
  toggleTheme: (event?: React.MouseEvent<HTMLElement>) => void
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light")
  const fadeTimer = useRef<number | undefined>(undefined)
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
      window.clearTimeout(fadeTimer.current)
      document.documentElement.removeAttribute("data-theme-fade")
      document.documentElement.removeAttribute("data-theme-reveal")
      window.removeEventListener("focus", syncTheme)
      document.removeEventListener("visibilitychange", syncTheme)
    }
  }, [])

  const toggleTheme = (event?: React.MouseEvent<HTMLElement>) => {
    const root = document.documentElement
    // Read ground-truth theme directly from the DOM so initial or rapid clicks never drift
    const currentTheme: Theme = root.classList.contains("dark") ? "dark" : "light"
    const newTheme: Theme = currentTheme === "light" ? "dark" : "light"
    const override: ThemeOverride = { theme: newTheme, expiresAt: nextThemeBoundary(new Date()).getTime() }
    preference.current = override
    try { sessionStorage.setItem(THEME_OVERRIDE_KEY, JSON.stringify(override)) } catch {}

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const commit = () => {
      applyTheme(newTheme)
      try {
        flushSync(() => setTheme(newTheme))
      } catch {
        setTheme(newTheme)
      }
    }

    if (activeTransition.current) {
      try { activeTransition.current.skipTransition() } catch {}
      activeTransition.current = null
      root.removeAttribute("data-theme-reveal")
    }

    if (reduced || !document.startViewTransition) {
      root.toggleAttribute("data-theme-fade", !reduced)
      window.clearTimeout(fadeTimer.current)
      if (!reduced) fadeTimer.current = window.setTimeout(() => root.removeAttribute("data-theme-fade"), 350)
      commit()
      return
    }

    const rect = event?.currentTarget?.getBoundingClientRect()
    const x = rect && rect.width > 0 ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect && rect.height > 0 ? rect.top + rect.height / 2 : 0
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    root.style.setProperty("--reveal-x", `${x}px`)
    root.style.setProperty("--reveal-y", `${y}px`)
    root.style.setProperty("--reveal-radius", `${Math.ceil(radius)}px`)
    root.setAttribute("data-theme-reveal", "")

    try {
      const transition = document.startViewTransition(commit)
      activeTransition.current = transition
      void transition.ready.catch(() => {
        applyTheme(newTheme)
        setTheme(newTheme)
      })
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
