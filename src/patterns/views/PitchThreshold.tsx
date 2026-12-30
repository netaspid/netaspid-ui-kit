import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Advertising agency. Supply a profile with three objects and three stages. */
export type PitchThresholdProps = CompositionProps

const definition = {
  name: 'PitchThreshold',
  group: 'app-pitch',
  title: 'Threshold check | Advertising agency',
  preset: ['limit'],
} as const

export function PitchThresholdView(props: PitchThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
