import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourierItemStepper',
  group: 'app-courier',
  title: 'Number of seats | Courier delivery',
  preset: ['special5'],
} as const

export function CourierItemStepperView(props: CourierItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
