import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Relocations. Supply a profile with three objects and three stages. */
export type MoveStageMapProps = CompositionProps

const definition = {
  name: 'MoveStageMap',
  group: 'app-move',
  title: 'Transition matrix | Relocations',
  preset: ['matrix'],
} as const

export function MoveStageMapView(props: MoveStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
