import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Data markup. Supply a profile with three objects and three stages. */
export type DatasetValueFieldProps = CompositionProps

const definition = {
  name: 'DatasetValueField',
  group: 'app-dataset',
  title: 'Baseline deviation | Data markup',
  preset: ['unit'],
} as const

export function DatasetValueFieldView(props: DatasetValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
