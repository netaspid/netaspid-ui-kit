import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Insurance. Supply a profile with three objects and three stages. */
export type PolicyTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'PolicyTriStateCheckbox',
  group: 'app-policy',
  title: 'Review | Insurance',
  preset: ['special1'],
} as const

export function PolicyTriStateCheckboxView(props: PolicyTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
