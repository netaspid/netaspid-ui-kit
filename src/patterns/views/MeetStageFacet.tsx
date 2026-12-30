import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Negotiating. Supply a profile with three objects and three stages. */
export type MeetStageFacetProps = CompositionProps

const definition = {
  name: 'MeetStageFacet',
  group: 'app-meet',
  title: 'Stage filter | Negotiating',
  preset: ['facet'],
} as const

export function MeetStageFacetView(props: MeetStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
