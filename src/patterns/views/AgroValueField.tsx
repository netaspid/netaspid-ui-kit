import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroValueFieldProps = CompositionProps

const definition = {
  name: 'AgroValueField',
  group: 'app-agro',
  title: 'Baseline deviation | Greenhouses',
  preset: ['unit'],
} as const

export function AgroValueFieldView(props: AgroValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
