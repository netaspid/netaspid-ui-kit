import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalProjectionProps = CompositionProps

const definition = {
  name: 'RentalProjection',
  group: 'app-rental',
  title: 'Period forecast | Rental of equipment',
  preset: ['forecast'],
} as const

export function RentalProjectionView(props: RentalProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
