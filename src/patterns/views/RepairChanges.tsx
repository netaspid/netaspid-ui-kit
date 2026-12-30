import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairChangesProps = CompositionProps

const definition = {
  name: 'RepairChanges',
  group: 'app-repair',
  title: 'Change preview | Repair of machinery',
  preset: ['audit'],
} as const

export function RepairChangesView(props: RepairChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
