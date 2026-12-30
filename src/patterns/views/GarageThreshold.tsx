import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Autoservice. Supply a profile with three objects and three stages. */
export type GarageThresholdProps = CompositionProps

const definition = {
  name: 'GarageThreshold',
  group: 'app-garage',
  title: 'Threshold check | Autoservice',
  preset: ['limit'],
} as const

export function GarageThresholdView(props: GarageThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
