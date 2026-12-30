import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Procurement. Supply a profile with three objects and three stages. */
export type SupplyCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupplyCapacitySegments',
  group: 'app-supply',
  title: 'Structure | Procurement',
  preset: ['special3'],
} as const

export function SupplyCapacitySegmentsView(props: SupplyCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
