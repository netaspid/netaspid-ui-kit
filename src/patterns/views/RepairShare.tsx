import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairShareProps = CompositionProps

const definition = {
  name: 'RepairShare',
  group: 'app-repair',
  title: 'Metric breakdown | Repair of machinery',
  preset: ['split'],
} as const

export function RepairShareView(props: RepairShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
