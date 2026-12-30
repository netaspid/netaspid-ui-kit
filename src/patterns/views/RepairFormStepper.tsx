import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stages / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairFormStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'RepairFormStepper',
  group: 'app-repair',
  title: 'Stages | Repair of machinery',
  preset: ['special5'],
} as const

export function RepairFormStepperView(props: RepairFormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
