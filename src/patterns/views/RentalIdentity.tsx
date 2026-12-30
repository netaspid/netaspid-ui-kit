import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalIdentityProps = CompositionProps

const definition = {
  name: 'RentalIdentity',
  group: 'app-rental',
  title: 'Item details | Rental of equipment',
  preset: ['identity'],
} as const

export function RentalIdentityView(props: RentalIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
