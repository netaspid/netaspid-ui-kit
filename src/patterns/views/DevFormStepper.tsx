import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Development of software. Supply a profile with three objects and three stages. */
export type DevFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'DevFormStepper',
  group: 'app-dev',
  title: 'Stages | Development of software',
  preset: ['special5'],
} as const

export function DevFormStepperView(props: DevFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
