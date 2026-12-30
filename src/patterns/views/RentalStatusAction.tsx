import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalStatusActionProps = CompositionProps

const definition = {
  name: 'RentalStatusAction',
  group: 'app-rental',
  title: 'Status action | Rental of equipment',
  preset: ['action'],
} as const

export function RentalStatusActionView(props: RentalStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
