import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalSignalProps = CompositionProps

const definition = {
  name: 'RentalSignal',
  group: 'app-rental',
  title: 'Analytics dashboard | Rental of equipment',
  preset: ['trend'],
} as const

export function RentalSignalView(props: RentalSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
