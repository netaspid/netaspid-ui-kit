import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairSignalProps = CompositionProps

const definition = {
  name: 'RepairSignal',
  group: 'app-repair',
  title: 'Analytics dashboard | Repair of machinery',
  preset: ['trend'],
} as const

export function RepairSignalView(props: RepairSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
