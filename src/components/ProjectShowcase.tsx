import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Project } from '../data/types'
import { DiagramView } from './DiagramView'
import { ShotButton } from './Lightbox'
import { Reveal } from './Reveal'

function Heading({ project, className = '' }: { project: Project; className?: string }) {
  return (
    <header className={className}>
      <p className="text-[0.9375rem] text-mute">{project.category}</p>
      <h3 className="mt-2 text-4xl sm:text-5xl">
        <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-signal">{project.name}</Link>
      </h3>
      <p className="mt-4 max-w-[34rem] text-xl leading-snug text-soft">{project.tagline}</p>
    </header>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link
        to={`/projects/${project.slug}`}
        className="group inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2 font-medium transition-colors hover:border-paper"
      >
        Read the case study<span className="sr-only">: {project.name}</span>
        <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link text-soft">{l.label}</a>
      ))}
    </p>
  )
}

const Stack = ({ project }: { project: Project }) => (
  <p className="mt-6 text-[0.9375rem] text-mute">
    <span className="sr-only">Built with </span>
    {project.stack.map((s, i) => (
      <span key={s}>
        <span className="whitespace-nowrap">{s}{i < project.stack.length - 1 && ','}</span>{' '}
      </span>
    ))}
  </p>
)

function Highlights({ project, columns }: { project: Project; columns?: boolean }) {
  return (
    <ul className={columns ? 'grid gap-x-8 gap-y-5 md:grid-cols-3' : 'space-y-4'}>
      {project.highlights.map((h) => (
        <li key={h} className={columns ? 'border-t border-line-strong pt-4 text-soft' : 'border-l border-line-strong pl-4 text-soft'}>{h}</li>
      ))}
    </ul>
  )
}

/** One full-width screenshot with the facts underneath. */
function Stage({ project }: { project: Project }) {
  return (
    <div className="wrap">
      <Reveal><Heading project={project} /></Reveal>
      <Reveal className="mt-10 grid gap-5 lg:grid-cols-[1.9fr_1fr]">
        <ShotButton shots={project.shots} index={0} sizes="(min-width: 1024px) 50rem, 92vw" />
        <div className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <ShotButton shots={project.shots} index={1} sizes="(min-width: 1024px) 26rem, 46vw" />
          <ShotButton shots={project.shots} index={2} sizes="(min-width: 1024px) 26rem, 46vw" crop="aspect-[16/8]" />
        </div>
      </Reveal>
      <Reveal className="mt-10">
        <Highlights project={project} columns />
        <Stack project={project} />
        <Links project={project} />
      </Reveal>
    </div>
  )
}

/** The architecture comes first, because the structure is the point of the project. */
function Blueprint({ project }: { project: Project }) {
  return (
    <div className="border-y border-line bg-band py-16 [--diagram-bg:var(--color-band)] sm:py-24">
      <div className="wrap">
        <Reveal className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
          <Heading project={project} />
          <p className="max-w-[36rem] text-soft">{project.problem}</p>
        </Reveal>
        <Reveal className="mt-12"><DiagramView diagram={project.diagram} id={`${project.slug}-home`} /></Reveal>
        <Reveal className="mt-12 grid gap-5 sm:grid-cols-2">
          <ShotButton shots={project.shots} index={0} sizes="(min-width: 640px) 38rem, 92vw" crop="aspect-[16/10]" />
          <ShotButton shots={project.shots} index={1} sizes="(min-width: 640px) 38rem, 92vw" crop="aspect-[16/10]" />
        </Reveal>
        <Reveal className="mt-10">
          <Highlights project={project} columns />
          <Stack project={project} />
          <Links project={project} />
        </Reveal>
      </div>
    </div>
  )
}

/** Text on one side, two screenshots on the other. */
function Split({ project }: { project: Project }) {
  return (
    <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
      <Reveal className="self-center">
        <Heading project={project} />
        <div className="mt-8"><Highlights project={project} /></div>
        <Stack project={project} />
        <Links project={project} />
      </Reveal>
      <Reveal className="space-y-6" delay={0.08}>
        <ShotButton shots={project.shots} index={0} sizes="(min-width: 1024px) 44rem, 92vw" />
        <ShotButton shots={project.shots} index={1} sizes="(min-width: 1024px) 34rem, 92vw" className="lg:ml-auto lg:w-4/5" />
      </Reveal>
    </div>
  )
}

/** A screenshot next to the measured results. */
function Evidence({ project }: { project: Project }) {
  return (
    <div className="wrap">
      <Reveal className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
        <Heading project={project} />
        <Highlights project={project} />
      </Reveal>
      <Reveal className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-[2fr_1fr]">
        <ShotButton shots={project.shots} index={0} sizes="(min-width: 1024px) 50rem, 92vw" />
        {project.results && (
          <div>
            <dl>
              {project.results.rows.map((r) => (
                <div key={r.label} className="border-t border-line py-4 first:border-t-0 first:pt-0">
                  <dt className="text-[0.9375rem] text-mute">{r.label}</dt>
                  <dd className="mt-1 text-2xl font-medium tracking-tight">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-line pt-4 text-sm text-mute">The first three come from 50 synthetic cases, the risk model from a real vehicle insurance dataset. The case study explains what they do and do not show.</p>
          </div>
        )}
      </Reveal>
      <Reveal>
        <Stack project={project} />
        <Links project={project} />
      </Reveal>
    </div>
  )
}

/** A picture that runs edge to edge. */
function Panorama({ project }: { project: Project }) {
  return (
    <div>
      <div className="wrap"><Reveal><Heading project={project} /></Reveal></div>
      <Reveal className="mx-auto mt-10 max-w-[110rem] 2xl:px-8">
        <ShotButton shots={project.shots} index={0} sizes="100vw" caption={false} crop="aspect-[4/3] sm:aspect-[2.43/1] max-2xl:rounded-none max-2xl:border-x-0" />
      </Reveal>
      <Reveal className="wrap mt-4">
        <p className="text-sm text-mute">{project.shots[0].caption}</p>
        <div className="mt-10"><Highlights project={project} columns /></div>
        <p className="mt-8 text-soft">{project.role}</p>
        <Stack project={project} />
        <Links project={project} />
      </Reveal>
    </div>
  )
}

/** Three images that only make sense side by side. */
function Triptych({ project }: { project: Project }) {
  return (
    <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <Reveal className="self-center">
        <Heading project={project} />
        <div className="mt-8"><Highlights project={project} /></div>
        <p className="mt-8 text-soft">{project.role}</p>
        <Stack project={project} />
        <Links project={project} />
      </Reveal>
      <Reveal className="self-center" delay={0.08}>
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {project.shots.map((s, i) => (
            <ShotButton key={s.id} shots={project.shots} index={i} sizes="(min-width: 1024px) 14rem, 30vw" />
          ))}
        </div>
        <p className="mt-5 text-sm text-mute">{project.shotNote}</p>
      </Reveal>
    </div>
  )
}

// Each project gets the layout that suits its material. New projects use Split.
const layouts: Record<string, (p: { project: Project }) => ReactNode> = {
  mergemate: Stage,
  dailystride: Blueprint,
  claimgraph: Split,
  tallyline: Evidence,
  breathahead: Panorama,
  'dpv-doc': Triptych,
}

export function ProjectShowcase({ project }: { project: Project }) {
  const Layout = layouts[project.slug] ?? Split
  return (
    <article aria-label={project.name}>
      <Layout project={project} />
    </article>
  )
}
