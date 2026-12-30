import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortStageFacetProps = CompositionProps

const definition = {
  name: 'PortStageFacet',
  group: 'app-port',
  title: 'Stage filter | Maritime logistics',
  preset: ['facet'],
} as const

export function PortStageFacetView(props: PortStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
