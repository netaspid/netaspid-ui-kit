import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierStageMapProps = CompositionProps

const definition = {
  name: 'CourierStageMap',
  group: 'app-courier',
  title: 'Transition matrix | Courier delivery',
  preset: ['matrix'],
} as const

export function CourierStageMapView(props: CourierStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
