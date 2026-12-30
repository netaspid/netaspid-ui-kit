import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Grants. Supply a profile with three objects and three stages. */
export type GrantValueFieldProps = CompositionProps

const definition = {
  name: 'GrantValueField',
  group: 'app-grant',
  title: 'Baseline deviation | Grants',
  preset: ['unit'],
} as const

export function GrantValueFieldView(props: GrantValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
