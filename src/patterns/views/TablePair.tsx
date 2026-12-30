import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Restaurant. Supply a profile with three objects and three stages. */
export type TablePairProps = CompositionProps

const definition = {
  name: 'TablePair',
  group: 'app-table',
  title: 'Record comparison | Restaurant',
  preset: ['compare'],
} as const

export function TablePairView(props: TablePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
