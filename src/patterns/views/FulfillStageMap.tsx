import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillStageMapProps = CompositionProps

const definition = {
  name: 'FulfillStageMap',
  group: 'app-fulfill',
  title: 'Transition matrix | Warehouse and equipment',
  preset: ['matrix'],
} as const

export function FulfillStageMapView(props: FulfillStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
