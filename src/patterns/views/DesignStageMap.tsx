import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Designing. Supply a profile with three objects and three stages. */
export type DesignStageMapProps = CompositionProps

const definition = {
  name: 'DesignStageMap',
  group: 'app-design',
  title: 'Transition matrix | Designing',
  preset: ['matrix'],
} as const

export function DesignStageMapView(props: DesignStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
