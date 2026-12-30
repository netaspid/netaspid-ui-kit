import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Restaurant. Supply a profile with three objects and three stages. */
export type TableSignalProps = CompositionProps

const definition = {
  name: 'TableSignal',
  group: 'app-table',
  title: 'Analytics dashboard | Restaurant',
  preset: ['trend'],
} as const

export function TableSignalView(props: TableSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
