import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Restaurant. Supply a profile with three objects and three stages. */
export type TableValueFieldProps = CompositionProps

const definition = {
  name: 'TableValueField',
  group: 'app-table',
  title: 'Baseline deviation | Restaurant',
  preset: ['unit'],
} as const

export function TableValueFieldView(props: TableValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
