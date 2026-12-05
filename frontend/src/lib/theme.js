import { useSyncExternalStore } from 'react'

const KEY = 'mmi_theme'
const listeners = new Set()

function current() {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/** Applies a theme ('light' | 'dark'), remembers it and notifies subscribers. */
export function setTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
  try { localStorage.setItem(KEY, theme) } catch { /* storage may be unavailable */ }
  listeners.forEach((l) => l())
}

// Follow the operating system setting until the visitor picks a theme themselves.
if (typeof window !== 'undefined') {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null
    try { saved = localStorage.getItem(KEY) } catch { /* ignore */ }
    if (!saved) {
      document.documentElement.classList.toggle('dark', e.matches)
      listeners.forEach((l) => l())
    }
  })
}

export function useTheme() {
  const theme = useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb) },
    current,
    () => 'light',
  )
  return [theme, () => setTheme(theme === 'dark' ? 'light' : 'dark')]
}
