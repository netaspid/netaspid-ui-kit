import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Sports clubs. Supply a profile with three objects and three stages. */
export type SportQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'SportQuantityStepper',
  group: 'app-sport',
  title: 'Places | Sports clubs',
  preset: ['special5'],
} as const

export function SportQuantityStepperView(props: SportQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
