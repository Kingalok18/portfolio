import { useReducedMotion, useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Link } from 'react-router'
import { journey } from '../data/profile'

export function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-3 left-[0.3125rem] top-3 w-px bg-line-strong md:left-[14.3125rem]">
        <m.span className="block h-full w-full origin-top bg-signal" style={{ scaleY: reduced ? 1 : progress }} />
      </span>
      {journey.map((j) => (
        <li key={j.what + j.when} className="relative pb-10 pl-9 last:pb-0 md:grid md:grid-cols-[12rem_1fr] md:gap-x-20 md:pl-0">
          <span aria-hidden="true" className="absolute left-0 top-[0.55rem] size-[0.6875rem] rounded-full border-2 border-signal bg-ink md:left-[14rem]" />
          <p className="text-[0.9375rem] text-mute md:pt-0.5 md:text-right">{j.when}</p>
          <div>
            <h3 className="text-xl">
              {j.project ? <Link to={`/projects/${j.project}`} className="link">{j.what}</Link> : j.what}
            </h3>
            <p className="mt-1.5 max-w-[38rem] text-soft">{j.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
