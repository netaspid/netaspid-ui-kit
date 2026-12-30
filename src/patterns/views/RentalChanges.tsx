import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalChangesProps = CompositionProps

const definition = {
  name: 'RentalChanges',
  group: 'app-rental',
  title: 'Change preview | Rental of equipment',
  preset: ['audit'],
} as const

export function RentalChangesView(props: RentalChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
