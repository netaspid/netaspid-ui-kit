import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Procurement. Supply a profile with three objects and three stages. */
export type SupplyStageMapProps = CompositionProps

const definition = {
  name: 'SupplyStageMap',
  group: 'app-supply',
  title: 'Transition matrix | Procurement',
  preset: ['matrix'],
} as const

export function SupplyStageMapView(props: SupplyStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
