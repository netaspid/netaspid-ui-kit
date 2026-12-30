import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'LicenseQuantityStepper',
  group: 'app-license',
  title: 'Package size | Subscriptions and licences',
  preset: ['special0'],
} as const

export function LicenseQuantityStepperView(props: LicenseQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
