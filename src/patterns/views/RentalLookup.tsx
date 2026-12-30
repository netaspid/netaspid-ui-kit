import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalLookupProps = CompositionProps

const definition = {
  name: 'RentalLookup',
  group: 'app-rental',
  title: 'Item lookup | Rental of equipment',
  preset: ['finder'],
} as const

export function RentalLookupView(props: RentalLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
