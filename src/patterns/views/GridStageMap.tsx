import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / The power grid. Supply a profile with three objects and three stages. */
export type GridStageMapProps = CompositionProps

const definition = {
  name: 'GridStageMap',
  group: 'app-grid',
  title: 'Transition matrix | The power grid',
  preset: ['matrix'],
} as const

export function GridStageMapView(props: GridStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
