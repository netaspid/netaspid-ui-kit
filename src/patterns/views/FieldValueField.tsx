import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / On-site service. Supply a profile with three objects and three stages. */
export type FieldValueFieldProps = CompositionProps

const definition = {
  name: 'FieldValueField',
  group: 'app-field',
  title: 'Baseline deviation | On-site service',
  preset: ['unit'],
} as const

export function FieldValueFieldView(props: FieldValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
