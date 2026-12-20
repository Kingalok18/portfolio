export interface DiagramNode {
  id: string
  x: number
  y: number
  w?: number
  h?: number
  label: string
  sub?: string
  /** core: the part that matters most. store: database or queue. external: outside the system. */
  kind?: 'core' | 'store' | 'external'
}
export type Side = 'l' | 'r' | 't' | 'b'
export interface DiagramEdge {
  from: string
  to: string
  /** Which sides the line leaves and enters, such as 'r-l'. */
  sides?: `${Side}-${Side}`
  label?: string
  dashed?: boolean
  /** Extra corner points between the two ends. */
  via?: [number, number][]
}
export interface Diagram {
  width: number
  /** Read out by screen readers in place of the drawing. */
  description: string
  nodes: DiagramNode[]
  edges: DiagramEdge[]
}

export interface Shot {
  id: string
  alt: string
  caption: string
}
export interface Point {
  title: string
  body: string
}
export interface FlowStep extends Point {
  /** Where the data is stored after this step, if it is stored. */
  saved?: string
}
export interface DataFlow {
  /** What starts the flow, such as "When a user uploads a paper". */
  title: string
  note?: string
  steps: FlowStep[]
}
export interface Metric {
  label: string
  value: string
  detail?: string
}

export interface Project {
  slug: string
  name: string
  category: string
  tagline: string
  period: string
  role: string
  overview: string
  problem: string
  /** Three short facts for the home page. */
  highlights: string[]
  features: string[]
  stack: string[]
  architecture: string
  diagram: Diagram
  /** What happens to data from the moment it enters the system. */
  dataFlow: DataFlow[]
  decisions: Point[]
  challenges: Point[]
  results?: { note: string; rows: Metric[] }
  limits: string[]
  shots: Shot[]
  shotNote?: string
  links: { label: string; href: string }[]
  /** Bullet points on the resume page. */
  resume: string[]
}
