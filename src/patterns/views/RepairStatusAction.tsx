import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairStatusActionProps = CompositionProps

const definition = {
  name: 'RepairStatusAction',
  group: 'app-repair',
  title: 'Status action | Repair of machinery',
  preset: ['action'],
} as const

export function RepairStatusActionView(props: RepairStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
