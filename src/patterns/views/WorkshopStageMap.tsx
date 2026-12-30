import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Production. Supply a profile with three objects and three stages. */
export type WorkshopStageMapProps = CompositionProps

const definition = {
  name: 'WorkshopStageMap',
  group: 'app-workshop',
  title: 'Transition matrix | Production',
  preset: ['matrix'],
} as const

export function WorkshopStageMapView(props: WorkshopStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
