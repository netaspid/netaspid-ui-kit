import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Restaurant. Supply a profile with three objects and three stages. */
export type TableQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'TableQuantityStepper',
  group: 'app-table',
  title: 'Places | Restaurant',
  preset: ['special5'],
} as const

export function TableQuantityStepperView(props: TableQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
