import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Salons and services. Supply a profile with three objects and three stages. */
export type SalonStageMapProps = CompositionProps

const definition = {
  name: 'SalonStageMap',
  group: 'app-salon',
  title: 'Transition matrix | Salons and services',
  preset: ['matrix'],
} as const

export function SalonStageMapView(props: SalonStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
