import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Restaurant. Supply a profile with three objects and three stages. */
export type TableRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'TableRoomSelector',
  group: 'app-table',
  title: 'Premises | Restaurant',
  preset: ['special4'],
} as const

export function TableRoomSelectorView(props: TableRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
