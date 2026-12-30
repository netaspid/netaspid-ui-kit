import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalValueFieldProps = CompositionProps

const definition = {
  name: 'RentalValueField',
  group: 'app-rental',
  title: 'Baseline deviation | Rental of equipment',
  preset: ['unit'],
} as const

export function RentalValueFieldView(props: RentalValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
