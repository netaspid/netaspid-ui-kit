import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Support. Supply a profile with three objects and three stages. */
export type SupportStageMapProps = CompositionProps

const definition = {
  name: 'SupportStageMap',
  group: 'app-support',
  title: 'Transition matrix | Support',
  preset: ['matrix'],
} as const

export function SupportStageMapView(props: SupportStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
