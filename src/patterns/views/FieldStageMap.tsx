import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / On-site service. Supply a profile with three objects and three stages. */
export type FieldStageMapProps = CompositionProps

const definition = {
  name: 'FieldStageMap',
  group: 'app-field',
  title: 'Transition matrix | On-site service',
  preset: ['matrix'],
} as const

export function FieldStageMapView(props: FieldStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
