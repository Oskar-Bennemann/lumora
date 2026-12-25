export type Theme = 'auto' | 'light' | 'dark'
export function applyAppearance(theme: Theme, scale: number) {
  const el = document.documentElement
  if (theme === 'auto') delete el.dataset.theme
  else el.dataset.theme = theme
  el.style.setProperty('--scale', String(scale))
  try { // Nur für den ersten Frame beim nächsten Start.
    if (theme === 'auto') localStorage.removeItem('lumora-theme')
    else localStorage.setItem('lumora-theme', theme)
  } catch { /* privater Modus */ }
}
