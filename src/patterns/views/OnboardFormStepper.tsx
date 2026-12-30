import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'OnboardFormStepper',
  group: 'app-onboard',
  title: 'Stages | Staff adaptation',
  preset: ['special5'],
} as const

export function OnboardFormStepperView(props: OnboardFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
