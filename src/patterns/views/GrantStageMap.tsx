import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Grants. Supply a profile with three objects and three stages. */
export type GrantStageMapProps = CompositionProps

const definition = {
  name: 'GrantStageMap',
  group: 'app-grant',
  title: 'Transition matrix | Grants',
  preset: ['matrix'],
} as const

export function GrantStageMapView(props: GrantStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
