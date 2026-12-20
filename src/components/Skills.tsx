import { useState } from 'react'
import { Link } from 'react-router'
import { repoUrl } from '../data/github'
import { projectBySlug } from '../data/projects'
import { skillGroups, type Skill } from '../data/skills'

function UsedIn({ skill }: { skill: Skill }) {
  return (
    <p className="mt-4 text-[0.9375rem] text-mute">
      {skill.name} in:{' '}
      {skill.in!.map((ref, i) => {
        const project = projectBySlug(ref)
        return (
          <span key={ref}>
            {i > 0 && ', '}
            {project ? (
              <Link to={`/projects/${ref}`} className="link text-paper">{project.name}</Link>
            ) : (
              <a href={repoUrl(ref)} target="_blank" rel="noreferrer" className="link text-paper">{ref}</a>
            )}
          </span>
        )
      })}
    </p>
  )
}

export function Skills() {
  const [selected, setSelected] = useState(`${skillGroups[0].name}/${skillGroups[0].skills[0].name}`)
  return (
    <dl>
      {skillGroups.map((group) => {
        const current = group.skills.find((s) => `${group.name}/${s.name}` === selected)
        return (
          <div key={group.name} className="grid gap-x-8 gap-y-3 border-t border-line py-6 md:grid-cols-[14rem_1fr]">
            <dt className="text-lg font-medium tracking-tight">
              {group.name}
              {group.note && <span className="block text-sm font-normal tracking-normal text-mute">{group.note}</span>}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
                {group.skills.map((skill) => {
                  const key = `${group.name}/${skill.name}`
                  return (
                    <li key={key}>
                      {skill.in ? (
                        <button
                          type="button"
                          aria-pressed={key === selected}
                          onClick={() => setSelected(key)}
                          className={`border-b border-dotted py-0.5 transition-colors ${
                            key === selected ? 'border-signal text-signal' : 'border-line-strong text-paper hover:border-signal'
                          }`}
                        >
                          {skill.name}
                        </button>
                      ) : (
                        <span className="block py-0.5 text-soft">{skill.name}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
              <div aria-live="polite">{current && <UsedIn skill={current} />}</div>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
