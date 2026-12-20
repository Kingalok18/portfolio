import { Link } from 'react-router'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-sm text-mute">
        <p>
          {profile.name}, {profile.location}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link to="/resume" className="link">Resume</Link></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer" className="link">GitHub</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a></li>
          <li><a href={`mailto:${profile.email}`} className="link">Email</a></li>
        </ul>
      </div>
    </footer>
  )
}
