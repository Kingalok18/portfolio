import type { Diagram, DiagramNode, Side } from '../data/types'

const W = 210
const H = 64

const box = (n: DiagramNode) => ({ x: n.x, y: n.y, w: n.w ?? W, h: n.h ?? H })

function anchor(n: DiagramNode, side: Side): [number, number] {
  const { x, y, w, h } = box(n)
  if (side === 'l') return [x, y + h / 2]
  if (side === 'r') return [x + w, y + h / 2]
  if (side === 't') return [x + w / 2, y]
  return [x + w / 2, y + h]
}

/** Right-angled route between two points, with one bend halfway when both sides face each other. */
function route(a: [number, number], b: [number, number], from: Side, to: Side, via?: [number, number][]) {
  if (via) return [a, ...via, b]
  const horizontal = (s: Side) => s === 'l' || s === 'r'
  if (horizontal(from) && horizontal(to)) {
    if (a[1] === b[1]) return [a, b]
    const mid = (a[0] + b[0]) / 2
    return [a, [mid, a[1]], [mid, b[1]], b]
  }
  if (!horizontal(from) && !horizontal(to)) {
    if (a[0] === b[0]) return [a, b]
    const mid = (a[1] + b[1]) / 2
    return [a, [a[0], mid], [b[0], mid], b]
  }
  return horizontal(from) ? [a, [b[0], a[1]], b] : [a, [a[0], b[1]], b]
}

const styles = {
  core: { fill: 'var(--color-node-core)', stroke: 'var(--color-signal)', dash: undefined },
  store: { fill: 'var(--color-node-store)', stroke: 'var(--color-node-line)', dash: undefined },
  external: { fill: 'transparent', stroke: 'var(--color-node-line)', dash: '5 4' },
  normal: { fill: 'var(--color-node)', stroke: 'var(--color-node-line)', dash: undefined },
}

export function DiagramView({ diagram, id }: { diagram: Diagram; id: string }) {
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]))
  const arrow = `arrow-${id}`
  const top = Math.min(...diagram.nodes.map((n) => n.y))
  const bottom = Math.max(...diagram.nodes.map((n) => n.y + (n.h ?? H)))
  return (
    <>
    <p className="mb-3 text-sm text-mute md:hidden">Scroll sideways to see the whole diagram.</p>
    <div className="diagram-scroll" tabIndex={0} role="group" aria-label="Architecture diagram">
      <svg
        viewBox={`-2 ${top - 4} ${diagram.width + 4} ${bottom - top + 8}`}
        className="h-auto w-full min-w-[46rem]"
        role="img"
        aria-label={diagram.description}
      >
        <defs>
          <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 7 4 1 7" fill="none" stroke="var(--color-wire)" strokeWidth="1.4" />
          </marker>
        </defs>
        {diagram.edges.map((e) => {
          const [from, to] = (e.sides ?? 'r-l').split('-') as [Side, Side]
          const points = route(anchor(byId.get(e.from)!, from), anchor(byId.get(e.to)!, to), from, to, e.via) as [number, number][]
          // The label sits on the longest straight part of the line.
          let best = 0
          let at: [number, number] = points[0]
          for (let i = 1; i < points.length; i++) {
            const [a, b] = [points[i - 1], points[i]]
            const length = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
            if (length > best) {
              best = length
              at = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
            }
          }
          // In a short sideways gap a label on the line would hide the arrow, so it goes above.
          const above = best < 60 && from !== 't' && from !== 'b' ? 14 : 0
          const labelWidth = (e.label?.length ?? 0) * 6.6 + 10
          return (
            <g key={`${e.from}-${e.to}`}>
              <polyline
                points={points.map((p) => p.join(',')).join(' ')}
                fill="none"
                stroke="var(--color-wire)"
                strokeWidth="1.3"
                strokeLinejoin="round"
                strokeDasharray={e.dashed ? '4 4' : undefined}
                markerEnd={`url(#${arrow})`}
              />
              {e.label && (
                <>
                  <rect x={at[0] - labelWidth / 2} y={at[1] - 9 - above} width={labelWidth} height={above ? 0 : 18} style={{ fill: 'var(--diagram-bg, var(--color-ink))' }} />
                  <text x={at[0]} y={at[1] + 4 - above} textAnchor="middle" fontSize="12" fill="var(--color-soft)">
                    {e.label}
                  </text>
                </>
              )}
            </g>
          )
        })}
        {diagram.nodes.map((n) => {
          const { x, y, w, h } = box(n)
          const s = styles[n.kind ?? 'normal']
          return (
            <g key={n.id}>
              <rect x={x} y={y} width={w} height={h} rx="7" fill={s.fill} stroke={s.stroke} strokeWidth="1.2" strokeDasharray={s.dash} />
              <text x={x + w / 2} y={y + h / 2 + (n.sub ? -4 : 5)} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--color-paper)">
                {n.label}
              </text>
              {n.sub && (
                <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize="12.5" fill="var(--color-mute)">
                  {n.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
    </>
  )
}
