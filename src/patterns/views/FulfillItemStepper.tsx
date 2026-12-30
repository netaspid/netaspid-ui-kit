import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Number of seats / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillItemStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'FulfillItemStepper',
  group: 'app-fulfill',
  title: 'Number of seats | Warehouse and equipment',
  preset: ['special5'],
} as const

export function FulfillItemStepperView(props: FulfillItemStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
