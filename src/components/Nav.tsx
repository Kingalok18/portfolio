import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { profile } from '../data/profile'
import { useActiveSection } from '../lib/useActiveSection'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { ThemeToggle } from './ThemeToggle'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const ids = sections.map((s) => s.id)

export function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids, pathname === '/')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const target = (id: string) => ({ pathname: '/', hash: id === 'home' ? '' : id })
  const isActive = (id: string) => active === id || (pathname.startsWith('/projects') && id === 'projects')
  const icon = 'grid size-10 place-items-center rounded-md text-soft transition-colors hover:bg-raised hover:text-paper'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center short:h-12 justify-between gap-4">
        <Link to="/" className="shrink-0 font-semibold tracking-tight" onClick={() => setOpen(false)}>
          {profile.shortName}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <Link
                  to={target(s.id)}
                  aria-current={isActive(s.id) ? 'true' : undefined}
                  className={`relative block px-3 py-2 text-[0.9375rem] transition-colors hover:text-paper ${isActive(s.id) ? 'text-paper' : 'text-mute'}`}
                >
                  {s.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-[0.72rem] h-0.5 short:-bottom-[0.25rem] origin-left bg-signal transition-transform duration-300 ${isActive(s.id) ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={`${icon} max-sm:hidden`}>
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={`${icon} max-sm:hidden`}>
            <LinkedInIcon size={18} />
          </a>
          <ThemeToggle className={icon} />
          <Link
            to="/resume"
            onClick={() => setOpen(false)}
            aria-current={pathname === '/resume' ? 'page' : undefined}
            className="ml-2 rounded-md bg-paper px-4 py-2 text-[0.9375rem] max-[21.5rem]:hidden short:py-1.5 font-medium text-ink transition-colors hover:bg-bright"
          >
            Resume
          </Link>
          <button
            type="button"
            className={`${icon} lg:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain bg-ink lg:hidden">
          <ul className="wrap py-4 short:grid short:grid-cols-2 short:gap-x-8 short:py-1">
            {sections.map((s) => (
              <li key={s.id} className="border-b border-line">
                <Link to={target(s.id)} onClick={() => setOpen(false)} className={`block py-4 text-2xl font-medium tracking-tight short:py-2 short:text-lg ${isActive(s.id) ? 'text-signal' : ''}`}>
                  {s.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-line">
              <Link to="/resume" onClick={() => setOpen(false)} className={`block py-4 text-2xl font-medium tracking-tight short:py-2 short:text-lg ${pathname === '/resume' ? 'text-signal' : ''}`}>
                Resume
              </Link>
            </li>
          </ul>
          <div className="wrap flex flex-wrap gap-x-6 py-4 text-soft short:py-1">
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-2">
              <GitHubIcon /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-2">
              <LinkedInIcon size={18} /> LinkedIn
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
