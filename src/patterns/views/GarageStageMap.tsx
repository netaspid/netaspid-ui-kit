import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Autoservice. Supply a profile with three objects and three stages. */
export type GarageStageMapProps = CompositionProps

const definition = {
  name: 'GarageStageMap',
  group: 'app-garage',
  title: 'Transition matrix | Autoservice',
  preset: ['matrix'],
} as const

export function GarageStageMapView(props: GarageStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
