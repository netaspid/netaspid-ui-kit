import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Charity. Supply a profile with three objects and three stages. */
export type FundQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'FundQuantityStepper',
  group: 'app-fund',
  title: 'Package size | Charity',
  preset: ['special0'],
} as const

export function FundQuantityStepperView(props: FundQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
