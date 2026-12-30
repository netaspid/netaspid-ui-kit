import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'VenueQuantityStepper',
  group: 'app-venue',
  title: 'Places | Tickets and events',
  preset: ['special5'],
} as const

export function VenueQuantityStepperView(props: VenueQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
