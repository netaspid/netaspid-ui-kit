import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Fleet management. Supply a profile with three objects and three stages. */
export type FleetItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'FleetItemStepper',
  group: 'app-fleet',
  title: 'Number of seats | Fleet management',
  preset: ['special5'],
} as const

export function FleetItemStepperView(props: FleetItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
