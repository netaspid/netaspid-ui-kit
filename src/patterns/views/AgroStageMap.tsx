import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroStageMapProps = CompositionProps

const definition = {
  name: 'AgroStageMap',
  group: 'app-agro',
  title: 'Transition matrix | Greenhouses',
  preset: ['matrix'],
} as const

export function AgroStageMapView(props: AgroStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
