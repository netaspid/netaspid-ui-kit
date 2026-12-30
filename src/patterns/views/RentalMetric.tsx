import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalMetricProps = CompositionProps

const definition = {
  name: 'RentalMetric',
  group: 'app-rental',
  title: 'Period indicator | Rental of equipment',
  preset: ['metric'],
} as const

export function RentalMetricView(props: RentalMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
