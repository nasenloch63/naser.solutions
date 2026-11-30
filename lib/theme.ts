export type Theme = "light" | "dark"

export const THEME_OVERRIDE_KEY = "themeOverride"
export interface ThemeOverride {
  theme: Theme
  expiresAt: number
}

export function scheduledTheme(hour: number): Theme {
  return hour >= 18 || hour < 10 ? "dark" : "light"
}

export function nextThemeBoundary(now: Date): Date {
  const next = new Date(now)
  const hour = now.getHours()
  if (hour >= 18) next.setDate(next.getDate() + 1)
  next.setHours(hour >= 10 && hour < 18 ? 18 : 10, 0, 0, 0)
  return next
}

export function parseThemeOverride(raw: string | null, now: Date): ThemeOverride | null {
  try {
    const value = raw ? JSON.parse(raw) : null
    if ((value?.theme === "light" || value?.theme === "dark") &&
      typeof value.expiresAt === "number" && Number.isFinite(value.expiresAt) && value.expiresAt > now.getTime()) {
      return { theme: value.theme, expiresAt: value.expiresAt }
    }
  } catch {}
  return null
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
  document.documentElement.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#fcfcfc")
}

export function themeRevealGeometry(
  bounds: Pick<DOMRectReadOnly, "left" | "top" | "width" | "height"> | null | undefined,
  viewport: { width: number; height: number },
): { origin: string; radius: string } {
  const width = viewport.width > 0 ? viewport.width : 1
  const height = viewport.height > 0 ? viewport.height : 1
  const hasBounds = Boolean(bounds && bounds.width > 0 && bounds.height > 0)
  const x = hasBounds ? bounds!.left + bounds!.width / 2 : width / 2
  const y = hasBounds ? bounds!.top + bounds!.height / 2 : 0
  const maxRadiusPx = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  // CSS Shapes resolves circle() percentage radii against hypot(w, h) / sqrt(2).
  const referenceLength = Math.hypot(width, height) / Math.SQRT2 || 1
  const radiusPercent = Math.ceil((maxRadiusPx / referenceLength) * 100)
  const originX = (x / width) * 100
  const originY = (y / height) * 100
  return {
    origin: `${originX.toFixed(4)}% ${originY.toFixed(4)}%`,
    radius: `${radiusPercent}%`,
  }
}

// Runs before paint so the scheduled default does not flash the wrong theme.
export const themeInitScript = `(() => { const now = new Date(); const hour = now.getHours(); let theme = hour >= 18 || hour < 10 ? 'dark' : 'light'; try { const saved = JSON.parse(sessionStorage.getItem('${THEME_OVERRIDE_KEY}')); if ((saved?.theme === 'dark' || saved?.theme === 'light') && typeof saved.expiresAt === 'number' && Number.isFinite(saved.expiresAt) && saved.expiresAt > now.getTime()) theme = saved.theme; } catch {} document.documentElement.classList.toggle('dark', theme === 'dark'); document.documentElement.style.colorScheme = theme; document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#fcfcfc'); })();`
