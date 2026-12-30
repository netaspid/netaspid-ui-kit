import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairStageMapProps = CompositionProps

const definition = {
  name: 'RepairStageMap',
  group: 'app-repair',
  title: 'Transition matrix | Repair of machinery',
  preset: ['matrix'],
} as const

export function RepairStageMapView(props: RepairStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
