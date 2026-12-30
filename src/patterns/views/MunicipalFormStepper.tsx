import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'MunicipalFormStepper',
  group: 'app-municipal',
  title: 'Stages | Urban services',
  preset: ['special5'],
} as const

export function MunicipalFormStepperView(props: MunicipalFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
