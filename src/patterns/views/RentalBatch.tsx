import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalBatchProps = CompositionProps

const definition = {
  name: 'RentalBatch',
  group: 'app-rental',
  title: 'Batch operation | Rental of equipment',
  preset: ['bulk'],
} as const

export function RentalBatchView(props: RentalBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
