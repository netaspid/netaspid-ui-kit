import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'PortItemStepper',
  group: 'app-port',
  title: 'Number of seats | Maritime logistics',
  preset: ['special5'],
} as const

export function PortItemStepperView(props: PortItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
