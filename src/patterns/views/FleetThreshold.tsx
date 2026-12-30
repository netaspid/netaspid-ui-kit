import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Fleet management. Supply a profile with three objects and three stages. */
export type FleetThresholdProps = CompositionProps

const definition = {
  name: 'FleetThreshold',
  group: 'app-fleet',
  title: 'Threshold check | Fleet management',
  preset: ['limit'],
} as const

export function FleetThresholdView(props: FleetThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
