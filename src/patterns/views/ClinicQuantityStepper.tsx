import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'ClinicQuantityStepper',
  group: 'app-clinic',
  title: 'Places | Enrollment in the clinic',
  preset: ['special5'],
} as const

export function ClinicQuantityStepperView(props: ClinicQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
