import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'CloudQuantityStepper',
  group: 'app-cloud',
  title: 'Package size | Cloud resources',
  preset: ['special0'],
} as const

export function CloudQuantityStepperView(props: CloudQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
