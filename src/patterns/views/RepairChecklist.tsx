import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairChecklistProps = CompositionProps

const definition = {
  name: 'RepairChecklist',
  group: 'app-repair',
  title: 'Completeness check | Repair of machinery',
  preset: ['quality'],
} as const

export function RepairChecklistView(props: RepairChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
