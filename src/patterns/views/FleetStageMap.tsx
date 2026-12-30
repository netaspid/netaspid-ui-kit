import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Fleet management. Supply a profile with three objects and three stages. */
export type FleetStageMapProps = CompositionProps

const definition = {
  name: 'FleetStageMap',
  group: 'app-fleet',
  title: 'Transition matrix | Fleet management',
  preset: ['matrix'],
} as const

export function FleetStageMapView(props: FleetStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
