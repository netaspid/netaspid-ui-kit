import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalThresholdProps = CompositionProps

const definition = {
  name: 'RentalThreshold',
  group: 'app-rental',
  title: 'Threshold check | Rental of equipment',
  preset: ['limit'],
} as const

export function RentalThresholdView(props: RentalThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
