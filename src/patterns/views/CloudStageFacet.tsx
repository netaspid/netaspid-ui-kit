import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudStageFacetProps = CompositionProps

const definition = {
  name: 'CloudStageFacet',
  group: 'app-cloud',
  title: 'Stage filter | Cloud resources',
  preset: ['facet'],
} as const

export function CloudStageFacetView(props: CloudStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
