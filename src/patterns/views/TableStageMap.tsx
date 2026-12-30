import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Restaurant. Supply a profile with three objects and three stages. */
export type TableStageMapProps = CompositionProps

const definition = {
  name: 'TableStageMap',
  group: 'app-table',
  title: 'Transition matrix | Restaurant',
  preset: ['matrix'],
} as const

export function TableStageMapView(props: TableStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
