import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Restaurant. Supply a profile with three objects and three stages. */
export type TableChangesProps = CompositionProps

const definition = {
  name: 'TableChanges',
  group: 'app-table',
  title: 'Change preview | Restaurant',
  preset: ['audit'],
} as const

export function TableChangesView(props: TableChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
