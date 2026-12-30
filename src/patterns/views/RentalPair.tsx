import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalPairProps = CompositionProps

const definition = {
  name: 'RentalPair',
  group: 'app-rental',
  title: 'Record comparison | Rental of equipment',
  preset: ['compare'],
} as const

export function RentalPairView(props: RentalPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
