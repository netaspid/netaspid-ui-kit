import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Support. Supply a profile with three objects and three stages. */
export type SupportFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupportFormStepper',
  group: 'app-support',
  title: 'Stages | Support',
  preset: ['special5'],
} as const

export function SupportFormStepperView(props: SupportFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
