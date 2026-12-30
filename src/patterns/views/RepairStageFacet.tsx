import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairStageFacetProps = CompositionProps

const definition = {
  name: 'RepairStageFacet',
  group: 'app-repair',
  title: 'Stage filter | Repair of machinery',
  preset: ['facet'],
} as const

export function RepairStageFacetView(props: RepairStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
