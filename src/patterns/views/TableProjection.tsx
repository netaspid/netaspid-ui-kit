import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Restaurant. Supply a profile with three objects and three stages. */
export type TableProjectionProps = CompositionProps

const definition = {
  name: 'TableProjection',
  group: 'app-table',
  title: 'Period forecast | Restaurant',
  preset: ['forecast'],
} as const

export function TableProjectionView(props: TableProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
