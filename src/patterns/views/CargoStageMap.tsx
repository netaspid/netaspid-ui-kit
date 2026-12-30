import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Transportation. Supply a profile with three objects and three stages. */
export type CargoStageMapProps = CompositionProps

const definition = {
  name: 'CargoStageMap',
  group: 'app-cargo',
  title: 'Transition matrix | Transportation',
  preset: ['matrix'],
} as const

export function CargoStageMapView(props: CargoStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
