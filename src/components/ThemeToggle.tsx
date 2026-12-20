import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

/** Switches between dark and light, and remembers the choice. index.html applies it on the next visit. */
export function ThemeToggle({ className }: { className: string }) {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')

  const toggle = () => {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#101114' : '#f6f7f9')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
    setLight(!light)
  }

  const label = light ? 'Switch to dark mode' : 'Switch to light mode'
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className={className}>
      {light ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
    </button>
  )
}
