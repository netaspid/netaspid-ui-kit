import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Insurance. Supply a profile with three objects and three stages. */
export type PolicyStageMapProps = CompositionProps

const definition = {
  name: 'PolicyStageMap',
  group: 'app-policy',
  title: 'Transition matrix | Insurance',
  preset: ['matrix'],
} as const

export function PolicyStageMapView(props: PolicyStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
