import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Banking. Supply a profile with three objects and three stages. */
export type AccountQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'AccountQuantityStepper',
  group: 'app-account',
  title: 'Package size | Banking',
  preset: ['special0'],
} as const

export function AccountQuantityStepperView(props: AccountQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
