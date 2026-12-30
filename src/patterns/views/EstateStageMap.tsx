import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Real estate. Supply a profile with three objects and three stages. */
export type EstateStageMapProps = CompositionProps

const definition = {
  name: 'EstateStageMap',
  group: 'app-estate',
  title: 'Transition matrix | Real estate',
  preset: ['matrix'],
} as const

export function EstateStageMapView(props: EstateStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
