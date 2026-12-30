import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Photo studios. Supply a profile with three objects and three stages. */
export type StudioQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'StudioQuantityStepper',
  group: 'app-studio',
  title: 'Places | Photo studios',
  preset: ['special5'],
} as const

export function StudioQuantityStepperView(props: StudioQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
