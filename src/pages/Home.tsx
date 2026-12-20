import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CopyEmail } from '../components/CopyEmail'
import { HeroTrace } from '../components/HeroTrace'
import { GitHubIcon, LinkedInIcon } from '../components/Icons'
import { Journey } from '../components/Journey'
import { ProjectShowcase } from '../components/ProjectShowcase'
import { Reveal } from '../components/Reveal'
import { Skills } from '../components/Skills'
import { githubAsOf, languages, moreProjects, otherRepos, repoUrl } from '../data/github'
import { about, achievements, education, profile } from '../data/profile'
import { projects } from '../data/projects'
import { usePageTitle } from '../lib/usePageTitle'

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap py-20 sm:py-28">
      <Reveal className="mb-12 max-w-[44rem]">
        <h2 id={`${id}-title`} className="text-3xl sm:text-[2.5rem]">{title}</h2>
        {intro && <p className="mt-4 text-lg text-soft">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export default function Home() {
  usePageTitle()
  return (
    <>
      <section id="home" className="wrap grid items-center gap-x-14 gap-y-14 pb-20 pt-14 sm:pt-20 short:pt-8 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1.2fr_1fr] lg:py-14">
        <div>
          <h1 className="text-[clamp(2.75rem,7.2vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.04em]">{profile.name}</h1>
          <p className="mt-6 text-xl text-signal sm:text-2xl">{profile.title}</p>
          <p className="mt-5 max-w-[36rem] text-lg text-soft">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/resume" className="rounded-md bg-paper px-5 py-2.5 font-medium text-ink transition-colors hover:bg-bright">View resume</Link>
            <Link to={{ pathname: '/', hash: 'contact' }} className="rounded-md border border-line-strong px-5 py-2.5 font-medium transition-colors hover:border-paper">Contact</Link>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-soft transition-colors hover:text-paper"><GitHubIcon size={19} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-soft transition-colors hover:text-paper"><LinkedInIcon size={17} /> LinkedIn</a>
          </div>
        </div>
        <HeroTrace />
      </section>

      <section id="about" aria-labelledby="about-title" className="border-t border-line">
        <div className="wrap grid gap-x-16 gap-y-8 py-20 sm:py-28 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 id="about-title" className="max-w-[20ch] text-3xl sm:text-[2.5rem]">{about.heading}</h2>
            <dl className="mt-10 max-w-[28rem]">
              {about.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-x-4 border-t border-line py-3">
                  <dt className="text-mute">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="max-w-[42rem] space-y-5 text-lg text-soft" delay={0.08}>
            {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      <Section id="skills" title="Skills, and where I used them" intro="Select a skill to see the projects that use it.">
        <Reveal><Skills /></Reveal>
      </Section>

      <section id="projects" aria-labelledby="projects-title" className="border-t border-line pt-20 sm:pt-28">
        <div className="wrap max-w-[78rem]">
          <Reveal className="max-w-[44rem]">
            <h2 id="projects-title" className="text-3xl sm:text-[2.5rem]">Projects</h2>
            <p className="mt-4 text-lg text-soft">
              Six systems, with real screenshots. Each case study covers the architecture, what happens to the data step by step, the decisions behind it and the known limits, with measured results where I have them.
            </p>
          </Reveal>
        </div>
        <div className="mt-20 space-y-28 sm:space-y-40">
          {projects.map((p) => <ProjectShowcase key={p.slug} project={p} />)}
        </div>
      </section>

      <section aria-labelledby="more-title" className="wrap pt-28 sm:pt-40">
        <Reveal><h2 id="more-title" className="text-2xl sm:text-3xl">More backend work</h2></Reveal>
        <ul className="mt-8">
          {moreProjects.map((r) => (
            <li key={r.name} className="border-t border-line">
              <a href={repoUrl(r.name)} target="_blank" rel="noreferrer" className="group grid gap-x-8 gap-y-2 py-6 md:grid-cols-[14rem_1fr_auto]">
                <span className="text-xl font-medium tracking-tight transition-colors group-hover:text-signal">{r.name.replace('-Backend', '').replace('money_manager', 'Money Manager')}</span>
                <span className="max-w-[44rem]">
                  <span className="block text-soft">{r.about}</span>
                  <span className="mt-2 block text-[0.9375rem] text-mute">{r.stack}</span>
                </span>
                <ArrowUpRight size={20} aria-hidden="true" className="hidden text-mute transition-colors group-hover:text-signal md:block" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="github" aria-labelledby="github-title" className="wrap grid gap-x-16 gap-y-10 py-24 sm:py-32 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <h2 id="github-title" className="text-2xl sm:text-3xl">On GitHub</h2>
          <p className="mt-4 max-w-[30rem] text-soft">
            17 public repositories. By main language: {languages.map((l) => `${l.name} ${l.repos}`).join(', ')}.
          </p>
          <p className="mt-6">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2 font-medium transition-colors hover:border-paper">
              <GitHubIcon size={18} /> Kingalok18
            </a>
          </p>
          <p className="mt-6 text-sm text-mute">Details as of {githubAsOf}.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {otherRepos.map((r) => (
              <li key={r.name} className="border-t border-line">
                <a href={repoUrl(r.name)} target="_blank" rel="noreferrer" className="group block py-4">
                  <span className="font-medium transition-colors group-hover:text-signal">{r.name}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-mute">{r.about}</span>
                  <span className="mt-1 block text-sm text-mute">{r.language}, updated {r.pushed}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <div className="border-t border-line">
        <Section id="journey" title="Journey"><Journey /></Section>
      </div>

      <section id="education" aria-labelledby="education-title" className="border-t border-line">
        <div className="wrap grid gap-x-16 gap-y-16 py-20 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <h2 id="education-title" className="text-3xl sm:text-[2.5rem]">Education</h2>
            <ul className="mt-10">
              {education.map((e) => (
                <li key={e.degree} className="flex items-start justify-between gap-6 border-t border-line py-5">
                  <div>
                    <h3 className="text-lg leading-snug">{e.school}</h3>
                    <p className="mt-1 text-soft">{e.degree}</p>
                    <p className="mt-1 text-[0.9375rem] text-mute">{e.period}</p>
                  </div>
                  <p className="shrink-0 text-lg font-medium">{e.score}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-[2.5rem]">Achievements</h2>
            <ul className="mt-10">
              {achievements.map((a) => (
                <li key={a.title} className="border-t border-line py-5">
                  <h3 className="text-lg leading-snug">{a.title}</h3>
                  <p className="mt-1 text-soft">{a.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
        <Reveal className="wrap py-24 sm:py-36">
          <h2 id="contact-title" className="max-w-[18ch] text-4xl sm:text-6xl">Have a backend role or a hard problem?</h2>
          <p className="mt-6 text-lg text-soft">Email is the quickest way to reach me.</p>
          <p className="mt-8">
            <a href={`mailto:${profile.email}`} className="link break-all text-2xl font-medium tracking-tight sm:text-4xl">{profile.email}</a>
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <CopyEmail />
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-soft transition-colors hover:text-paper"><LinkedInIcon size={17} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-soft transition-colors hover:text-paper"><GitHubIcon size={19} /> GitHub</a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
