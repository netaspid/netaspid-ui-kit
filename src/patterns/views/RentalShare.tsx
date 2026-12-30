import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalShareProps = CompositionProps

const definition = {
  name: 'RentalShare',
  group: 'app-rental',
  title: 'Metric breakdown | Rental of equipment',
  preset: ['split'],
} as const

export function RentalShareView(props: RentalShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
