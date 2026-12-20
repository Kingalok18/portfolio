import { breathahead } from './breathahead'
import { claimgraph } from './claimgraph'
import { dailystride } from './dailystride'
import { dpvDoc } from './dpv-doc'
import { mergemate } from './mergemate'
import { tallyline } from './tallyline'

// Order on the home page and the resume.
export const projects = [claimgraph, breathahead, tallyline, mergemate, dailystride, dpvDoc]

export const projectBySlug = (slug?: string) => projects.find((p) => p.slug === slug)
