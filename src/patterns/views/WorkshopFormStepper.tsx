import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Production. Supply a profile with three objects and three stages. */
export type WorkshopFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'WorkshopFormStepper',
  group: 'app-workshop',
  title: 'Stages | Production',
  preset: ['special5'],
} as const

export function WorkshopFormStepperView(props: WorkshopFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
