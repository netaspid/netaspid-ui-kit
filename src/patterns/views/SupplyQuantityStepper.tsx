import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Procurement. Supply a profile with three objects and three stages. */
export type SupplyQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupplyQuantityStepper',
  group: 'app-supply',
  title: 'Package size | Procurement',
  preset: ['special0'],
} as const

export function SupplyQuantityStepperView(props: SupplyQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
