import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairOwnerProps = CompositionProps

const definition = {
  name: 'RepairOwner',
  group: 'app-repair',
  title: 'Assignee selection | Repair of machinery',
  preset: ['assign'],
} as const

export function RepairOwnerView(props: RepairOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
