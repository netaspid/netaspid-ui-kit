import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Air quality. Supply a profile with three objects and three stages. */
export type AirThresholdProps = CompositionProps

const definition = {
  name: 'AirThreshold',
  group: 'app-air',
  title: 'Threshold check | Air quality',
  preset: ['limit'],
} as const

export function AirThresholdView(props: AirThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
