import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Printing. Supply a profile with three objects and three stages. */
export type PrintStageFacetProps = CompositionProps

const definition = {
  name: 'PrintStageFacet',
  group: 'app-print',
  title: 'Stage filter | Printing',
  preset: ['facet'],
} as const

export function PrintStageFacetView(props: PrintStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
