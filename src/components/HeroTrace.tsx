import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

// The steps and values come from ClaimGraph's recorded test run (results/fixture_eval.json, four short test papers).
const steps = [
  { label: 'Add the papers', text: 'Four short test papers on dropout go into the library.', code: '4 PDFs imported' },
  { label: 'Read the text', text: 'Each PDF is split into sections. Page positions are kept, so a quote can be opened later.', code: 'sections and pages saved' },
  { label: 'Extract the claims', text: 'A small model on the laptop proposes claims, each with a quote from the paper.', code: '12 claims proposed' },
  { label: 'Check every quote', text: 'A claim is dropped if its quote is not in the paper, or is not really a finding.', code: '4 kept, 8 dropped' },
  { label: 'Group by topic', text: 'Claims that mean similar things are put together, then paired up.', code: '1 topic, 6 pairs' },
  { label: 'Compare the pairs', text: 'One paper says dropout raised test accuracy. Another says it lowered it.', code: 'model reads: contradiction' },
  { label: 'Compare the conditions', text: 'Both used the same dataset, model and metric, so the conflict is real.', code: 'CIFAR-10, ResNet-50, test accuracy' },
  {
    label: 'Show the result',
    text: 'Some of these papers really disagree. Others only seem to, because one of them used ImageNet.',
    code: '2 contradictions, 2 different settings',
  },
]
const last = steps.length - 1

export function HeroTrace() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (reduced) {
      setActive(last)
      setPlaying(false)
    }
  }, [reduced])

  useEffect(() => {
    if (!playing || active >= last) return
    const timer = setTimeout(() => setActive((i) => i + 1), active === 0 ? 1400 : 1700)
    return () => clearTimeout(timer)
  }, [playing, active])

  const step = steps[active]
  return (
    <section aria-label="How ClaimGraph compares research papers" className="rounded-xl border border-line bg-panel">
      <header className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-4">
        <h2 className="text-base font-medium tracking-normal">Four papers through ClaimGraph</h2>
        <Link to="/projects/claimgraph" className="link shrink-0 text-sm text-soft">
          Case study
        </Link>
      </header>
      <ol className="relative px-5 py-4">
        <span aria-hidden="true" className="absolute bottom-[2.1rem] left-[1.625rem] top-[2.1rem] w-px bg-line-strong">
          <m.span
            className="block h-full w-full origin-top bg-signal"
            initial={false}
            animate={{ scaleY: active / last }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </span>
        {steps.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              aria-current={i === active ? 'step' : undefined}
              onClick={() => {
                setPlaying(false)
                setActive(i)
              }}
              className={`relative flex w-full items-center gap-4 py-[0.42rem] text-left text-[0.9375rem] transition-colors hover:text-paper ${
                i === active ? 'font-medium text-paper' : i < active ? 'text-soft' : 'text-mute'
              }`}
            >
              <span
                aria-hidden="true"
                className={`relative size-[0.8125rem] shrink-0 rounded-full border-2 transition-colors duration-300 ${
                  i <= active ? 'border-signal' : 'border-line-strong'
                } ${i === active ? 'bg-signal' : 'bg-panel'}`}
              />
              {s.label}
            </button>
          </li>
        ))}
      </ol>
      <div className="min-h-[8.75rem] border-t border-line px-5 py-4">
        <m.div key={active} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <p className="text-[0.9375rem] leading-relaxed text-paper">{step.text}</p>
          <p className="mt-2 font-mono text-[0.8125rem] text-signal">{step.code}</p>
        </m.div>
      </div>
    </section>
  )
}
