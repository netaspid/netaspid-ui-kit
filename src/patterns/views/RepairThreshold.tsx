import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairThresholdProps = CompositionProps

const definition = {
  name: 'RepairThreshold',
  group: 'app-repair',
  title: 'Threshold check | Repair of machinery',
  preset: ['limit'],
} as const

export function RepairThresholdView(props: RepairThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
