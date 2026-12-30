import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / The railway. Supply a profile with three objects and three stages. */
export type RailThresholdProps = CompositionProps

const definition = {
  name: 'RailThreshold',
  group: 'app-rail',
  title: 'Threshold check | The railway',
  preset: ['limit'],
} as const

export function RailThresholdView(props: RailThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
