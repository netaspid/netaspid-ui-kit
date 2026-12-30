import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Team resources. Supply a profile with three objects and three stages. */
export type SprintQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'SprintQuantityStepper',
  group: 'app-sprint',
  title: 'Package size | Team resources',
  preset: ['special0'],
} as const

export function SprintQuantityStepperView(props: SprintQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
