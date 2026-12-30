import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'ReturnsItemStepper',
  group: 'app-returns',
  title: 'Number of seats | Reverse logistics',
  preset: ['special5'],
} as const

export function ReturnsItemStepperView(props: ReturnsItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
