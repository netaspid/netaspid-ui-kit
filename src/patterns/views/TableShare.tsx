import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Restaurant. Supply a profile with three objects and three stages. */
export type TableShareProps = CompositionProps

const definition = {
  name: 'TableShare',
  group: 'app-table',
  title: 'Metric breakdown | Restaurant',
  preset: ['split'],
} as const

export function TableShareView(props: TableShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
