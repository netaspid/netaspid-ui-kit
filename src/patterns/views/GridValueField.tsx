import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / The power grid. Supply a profile with three objects and three stages. */
export type GridValueFieldProps = CompositionProps

const definition = {
  name: 'GridValueField',
  group: 'app-grid',
  title: 'Baseline deviation | The power grid',
  preset: ['unit'],
} as const

export function GridValueFieldView(props: GridValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
