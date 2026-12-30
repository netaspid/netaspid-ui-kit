import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Procurement. Supply a profile with three objects and three stages. */
export type SupplyThresholdProps = CompositionProps

const definition = {
  name: 'SupplyThreshold',
  group: 'app-supply',
  title: 'Threshold check | Procurement',
  preset: ['limit'],
} as const

export function SupplyThresholdView(props: SupplyThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
