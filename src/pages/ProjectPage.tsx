import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { DiagramView } from '../components/DiagramView'
import { ShotButton } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import { projectBySlug, projects } from '../data/projects'
import type { DataFlow, Point } from '../data/types'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Reveal className="grid gap-x-12 gap-y-5 border-t border-line py-12 lg:grid-cols-[16rem_1fr] lg:py-16">
    <h2 className="text-2xl">{title}</h2>
    <div className="min-w-0">{children}</div>
  </Reveal>
)

const Points = ({ items }: { items: Point[] }) => (
  <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
    {items.map((d) => (
      <div key={d.title}>
        <dt className="text-lg font-medium leading-snug tracking-tight">{d.title}</dt>
        <dd className="mt-2 text-soft">{d.body}</dd>
      </div>
    ))}
  </dl>
)

const List = ({ items }: { items: string[] }) => (
  <ul className="max-w-[46rem] list-disc space-y-2.5 pl-5 text-soft marker:text-line-strong">
    {items.map((i) => <li key={i} className="pl-1.5">{i}</li>)}
  </ul>
)

const Flow = ({ flow }: { flow: DataFlow }) => (
  <section className="max-w-[46rem]">
    <h3 className="text-xl">{flow.title}</h3>
    {flow.note && <p className="mt-2 text-mute">{flow.note}</p>}
    <ol className="mt-6">
      {flow.steps.map((s, i) => (
        <li key={s.title} className="group relative flex gap-4 pb-8 last:pb-0 sm:gap-5">
          <span aria-hidden="true" className="absolute bottom-0 left-4 top-8 w-px bg-line-strong group-last:hidden" />
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-sm text-soft">{i + 1}</span>
          <div className="min-w-0 pt-0.5">
            <h4 className="text-lg font-medium leading-snug tracking-tight">{s.title}</h4>
            <p className="mt-1.5 text-soft">{s.body}</p>
            {s.saved && <p className="mt-2 text-[0.9375rem] text-mute">Stored in: <span className="text-signal">{s.saved}</span></p>}
          </div>
        </li>
      ))}
    </ol>
  </section>
)

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projectBySlug(slug)
  usePageTitle(project?.name ?? 'Page not found')
  if (!project) return <NotFound />

  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  // Narrow pictures, such as receipts, look better side by side than full width.
  const portrait = project.slug === 'dpv-doc'
  const gallery = portrait ? project.shots : project.shots.slice(1)

  const screens = (
    <Reveal className="border-t border-line py-12 lg:py-16">
      <h2 className="text-2xl">{portrait ? 'An attack you cannot see' : 'More screens'}</h2>
      {project.shotNote && <p className="mt-3 max-w-[46rem] text-mute">{project.shotNote}</p>}
      <div className={`mt-8 grid gap-x-6 gap-y-10 ${portrait ? 'max-w-[56rem] grid-cols-3' : 'sm:grid-cols-2'}`}>
        {gallery.map((s) => (
          <ShotButton
            key={s.id}
            shots={project.shots}
            index={project.shots.indexOf(s)}
            sizes={portrait ? '30vw' : '(min-width: 640px) 37rem, 92vw'}
            crop={portrait ? undefined : 'aspect-[16/10]'}
          />
        ))}
      </div>
    </Reveal>
  )

  return (
    <article className="wrap pb-20 pt-10 sm:pt-14">
      <Link to={{ pathname: '/', hash: 'projects' }} className="inline-flex items-center gap-2 text-[0.9375rem] text-mute transition-colors hover:text-paper">
        <ArrowLeft size={17} aria-hidden="true" /> All projects
      </Link>

      <header className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[1.7fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.125rem,12vw,3rem)] tracking-[-0.035em] sm:text-7xl">{project.name}</h1>
          <p className="mt-5 max-w-[40rem] text-2xl leading-snug text-soft">{project.tagline}</p>
          <p className="mt-6 max-w-[42rem] text-lg text-soft">{project.overview}</p>
          {project.links.length > 0 && (
            <p className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`rounded-md px-5 py-2.5 font-medium transition-colors ${i === 0 ? 'bg-paper text-ink hover:bg-bright' : 'border border-line-strong hover:border-paper'}`}
                >
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </div>
        <dl className="space-y-5 text-[0.9375rem] lg:border-l lg:border-line lg:pl-8">
          <div><dt className="text-mute">Type</dt><dd className="mt-1">{project.category}</dd></div>
          <div><dt className="text-mute">When</dt><dd className="mt-1">{project.period}</dd></div>
          <div><dt className="text-mute">Role</dt><dd className="mt-1">{project.role}</dd></div>
          <div><dt className="text-mute">Built with</dt><dd className="mt-1">{project.stack.join(', ')}</dd></div>
        </dl>
      </header>

      {!portrait && <ShotButton shots={project.shots} index={0} eager sizes="(min-width: 1280px) 74rem, 92vw" className="mt-14" />}

      <div className="mt-14">
        {portrait && screens}
        <Block title="The problem"><p className="max-w-[46rem] text-xl leading-relaxed text-paper">{project.problem}</p></Block>
        <Block title="What it does"><List items={project.features} /></Block>
        <Reveal className="border-t border-line py-12 lg:py-16">
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[16rem_1fr]">
            <h2 className="text-2xl">Architecture</h2>
            <p className="max-w-[46rem] text-soft">{project.architecture}</p>
          </div>
          <div className="mt-10 rounded-xl border border-line bg-ink p-4 sm:p-8"><DiagramView diagram={project.diagram} id={project.slug} /></div>
        </Reveal>
        <Block title="Data flow"><div className="space-y-14">{project.dataFlow.map((f) => <Flow key={f.title} flow={f} />)}</div></Block>
        <Block title="Decisions"><Points items={project.decisions} /></Block>
        <Block title="Hard parts"><Points items={project.challenges} /></Block>
        {project.results && (
          <Block title="Results">
            <dl className="max-w-[50rem]">
              {project.results.rows.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4 first:pt-0">
                  <dt>
                    {r.label}
                    {r.detail && <span className="block text-[0.9375rem] text-mute">{r.detail}</span>}
                  </dt>
                  <dd className="shrink-0 text-xl font-medium tracking-tight">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 max-w-[46rem] text-[0.9375rem] text-mute">{project.results.note}</p>
          </Block>
        )}
        <Block title="Known limits"><List items={project.limits} /></Block>
        {!portrait && screens}
      </div>

      <Link to={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-10">
        <span>
          <span className="block text-[0.9375rem] text-mute">Next project</span>
          <span className="mt-1 block text-3xl font-semibold tracking-tight transition-colors group-hover:text-signal sm:text-4xl">{next.name}</span>
        </span>
        <ArrowRight size={30} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  )
}
