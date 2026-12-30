import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / On-site service. Supply a profile with three objects and three stages. */
export type FieldItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'FieldItemStepper',
  group: 'app-field',
  title: 'Number of seats | On-site service',
  preset: ['special5'],
} as const

export function FieldItemStepperView(props: FieldItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
