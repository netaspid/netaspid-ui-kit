import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalChecklistProps = CompositionProps

const definition = {
  name: 'RentalChecklist',
  group: 'app-rental',
  title: 'Completeness check | Rental of equipment',
  preset: ['quality'],
} as const

export function RentalChecklistView(props: RentalChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
