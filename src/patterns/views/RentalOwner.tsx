import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalOwnerProps = CompositionProps

const definition = {
  name: 'RentalOwner',
  group: 'app-rental',
  title: 'Assignee selection | Rental of equipment',
  preset: ['assign'],
} as const

export function RentalOwnerView(props: RentalOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
