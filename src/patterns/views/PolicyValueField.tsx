import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Insurance. Supply a profile with three objects and three stages. */
export type PolicyValueFieldProps = CompositionProps

const definition = {
  name: 'PolicyValueField',
  group: 'app-policy',
  title: 'Baseline deviation | Insurance',
  preset: ['unit'],
} as const

export function PolicyValueFieldView(props: PolicyValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
