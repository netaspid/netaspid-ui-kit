import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Structure / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'RentalCapacitySegments',
  group: 'app-rental',
  title: 'Structure | Rental of equipment',
  preset: ['special3'],
} as const

export function RentalCapacitySegmentsView(props: RentalCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
