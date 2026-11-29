import { themeNames, type ThemeName } from '../types'

export const themeColors: Record<ThemeName, string> = {
  pastel: '#ef8fa6',
  ink: '#2f6d62',
  night: '#7cc7e8',
  citrus: '#ff9f1c'
}

const KEY = 'theme'
const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export function normalizeTheme(value: unknown): ThemeName | null {
  if (value === 'dark') return 'night'
  return themeNames.find((name) => name === value) ?? null
}

export function readStoredTheme(): ThemeName | null {
  try {
    return normalizeTheme(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

export function writeStoredTheme(name: ThemeName): void {
  try { localStorage.setItem(KEY, name) } catch { /* private mode: session-only state */ }
}

export function applyTheme(name: ThemeName): void {
  document.documentElement.dataset.theme = name
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[name])
}

export function writerColors() {
  return {
    strokeColor: css('--text') || '#33323a',
    outlineColor: css('--border') || '#efe0df',
    highlightColor: css('--primary') || '#ef8fa6',
    drawingColor: css('--primary-hover') || '#e37390'
  }
}
