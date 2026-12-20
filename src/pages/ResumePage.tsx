import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { achievements, education, profile } from '../data/profile'
import { projects } from '../data/projects'
import { resumeSkills } from '../data/resume'
import { usePageTitle } from '../lib/usePageTitle'

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-x-12 gap-y-5 border-t border-line py-10 lg:grid-cols-[12rem_1fr]">
    <h2 className="text-xl">{title}</h2>
    <div className="min-w-0">{children}</div>
  </section>
)

export default function ResumePage() {
  usePageTitle('Resume')
  return (
    <div className="mx-auto w-full max-w-[64rem] px-[clamp(1.25rem,4vw,2.5rem)] pb-20 pt-14 sm:pt-20">
      <header className="pb-10">
        <h1 className="text-4xl tracking-[-0.035em] sm:text-6xl">{profile.name}</h1>
        <p className="mt-4 text-xl text-signal">{profile.title}</p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {profile.phone && <li><a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="link">{profile.phone}</a></li>}
          <li><a href={`mailto:${profile.email}`} className="link">{profile.email}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer" className="link">GitHub</a></li>
          <li className="text-mute">{profile.location}</li>
        </ul>
      </header>

      <Part title="Education">
        <ul className="space-y-6">
          {education.map((e) => (
            <li key={e.degree} className="flex flex-wrap justify-between gap-x-8 gap-y-1">
              <div>
                <h3 className="text-lg leading-snug">{e.school}</h3>
                <p className="text-soft">{e.degree}</p>
              </div>
              <div className="sm:text-right">
                <p className="font-medium">{e.score}</p>
                <p className="text-[0.9375rem] text-mute">{e.period}</p>
              </div>
            </li>
          ))}
        </ul>
      </Part>

      <Part title="Projects">
        <ul className="space-y-11">
          {projects.map((p) => (
            <li key={p.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                <h3 className="text-lg leading-snug">
                  <Link to={`/projects/${p.slug}`} className="link">{p.name}</Link>
                  <span className="font-normal text-soft">, {p.category.replace(', final-year project', '')}</span>
                </h3>
                <p className="text-[0.9375rem] text-mute">{p.period}</p>
              </div>
              <p className="mt-1.5 text-[0.9375rem] text-mute">{p.stack.join(', ')}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-soft marker:text-line-strong">
                {p.role.startsWith('Team') && !p.resume[0].includes('team') && <li className="pl-1">{p.role}</li>}
                {p.resume.map((r) => <li key={r} className="pl-1">{r}</li>)}
              </ul>
              {p.links.length > 0 && (
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
                  {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link text-soft">{l.label}</a>)}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Part>

      <Part title="Skills">
        <dl className="space-y-3">
          {resumeSkills.map((s) => (
            <div key={s.group} className="grid gap-x-8 sm:grid-cols-[13rem_1fr]">
              <dt className="text-mute">{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title="Achievements">
        <ul className="space-y-5">
          {achievements.map((a) => (
            <li key={a.title}>
              <h3 className="text-lg leading-snug">{a.title}</h3>
              <p className="text-soft">{a.detail}</p>
            </li>
          ))}
        </ul>
      </Part>
    </div>
  )
}
