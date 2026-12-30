import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'RentalQuantityStepper',
  group: 'app-rental',
  title: 'Package size | Rental of equipment',
  preset: ['special0'],
} as const

export function RentalQuantityStepperView(props: RentalQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
