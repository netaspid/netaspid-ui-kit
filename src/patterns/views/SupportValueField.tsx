import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Support. Supply a profile with three objects and three stages. */
export type SupportValueFieldProps = CompositionProps

const definition = {
  name: 'SupportValueField',
  group: 'app-support',
  title: 'Baseline deviation | Support',
  preset: ['unit'],
} as const

export function SupportValueFieldView(props: SupportValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
