import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Salons and services. Supply a profile with three objects and three stages. */
export type SalonQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'SalonQuantityStepper',
  group: 'app-salon',
  title: 'Places | Salons and services',
  preset: ['special5'],
} as const

export function SalonQuantityStepperView(props: SalonQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
