import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Solar power. Supply a profile with three objects and three stages. */
export type SolarThresholdProps = CompositionProps

const definition = {
  name: 'SolarThreshold',
  group: 'app-solar',
  title: 'Threshold check | Solar power',
  preset: ['limit'],
} as const

export function SolarThresholdView(props: SolarThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
