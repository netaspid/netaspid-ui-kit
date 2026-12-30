import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Data markup. Supply a profile with three objects and three stages. */
export type DatasetStageMapProps = CompositionProps

const definition = {
  name: 'DatasetStageMap',
  group: 'app-dataset',
  title: 'Transition matrix | Data markup',
  preset: ['matrix'],
} as const

export function DatasetStageMapView(props: DatasetStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
