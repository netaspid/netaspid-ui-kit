import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / The railway. Supply a profile with three objects and three stages. */
export type RailItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'RailItemStepper',
  group: 'app-rail',
  title: 'Number of seats | The railway',
  preset: ['special5'],
} as const

export function RailItemStepperView(props: RailItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
