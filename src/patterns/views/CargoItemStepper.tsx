import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Transportation. Supply a profile with three objects and three stages. */
export type CargoItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'CargoItemStepper',
  group: 'app-cargo',
  title: 'Number of seats | Transportation',
  preset: ['special5'],
} as const

export function CargoItemStepperView(props: CargoItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
