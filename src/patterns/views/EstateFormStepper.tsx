import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Real estate. Supply a profile with three objects and three stages. */
export type EstateFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'EstateFormStepper',
  group: 'app-estate',
  title: 'Stages | Real estate',
  preset: ['special5'],
} as const

export function EstateFormStepperView(props: EstateFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
