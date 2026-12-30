import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Restaurant. Supply a profile with three objects and three stages. */
export type TableSelectionTotalProps = CompositionProps

const definition = {
  name: 'TableSelectionTotal',
  group: 'app-table',
  title: 'Selection total | Restaurant',
  preset: ['sum'],
} as const

export function TableSelectionTotalView(props: TableSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
