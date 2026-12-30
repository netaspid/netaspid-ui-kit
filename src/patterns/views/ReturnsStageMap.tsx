import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsStageMapProps = CompositionProps

const definition = {
  name: 'ReturnsStageMap',
  group: 'app-returns',
  title: 'Transition matrix | Reverse logistics',
  preset: ['matrix'],
} as const

export function ReturnsStageMapView(props: ReturnsStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
