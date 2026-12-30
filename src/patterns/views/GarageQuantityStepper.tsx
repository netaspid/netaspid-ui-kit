import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Autoservice. Supply a profile with three objects and three stages. */
export type GarageQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'GarageQuantityStepper',
  group: 'app-garage',
  title: 'Places | Autoservice',
  preset: ['special5'],
} as const

export function GarageQuantityStepperView(props: GarageQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
