import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalSelectionTotalProps = CompositionProps

const definition = {
  name: 'RentalSelectionTotal',
  group: 'app-rental',
  title: 'Selection total | Rental of equipment',
  preset: ['sum'],
} as const

export function RentalSelectionTotalView(props: RentalSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
