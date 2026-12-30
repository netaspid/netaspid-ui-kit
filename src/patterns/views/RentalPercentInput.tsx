import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'RentalPercentInput',
  group: 'app-rental',
  title: 'Share | Rental of equipment',
  preset: ['special1'],
} as const

export function RentalPercentInputView(props: RentalPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
