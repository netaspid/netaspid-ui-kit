import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / The railway. Supply a profile with three objects and three stages. */
export type RailValueFieldProps = CompositionProps

const definition = {
  name: 'RailValueField',
  group: 'app-rail',
  title: 'Baseline deviation | The railway',
  preset: ['unit'],
} as const

export function RailValueFieldView(props: RailValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
