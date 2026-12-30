import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairSelectionTotalProps = CompositionProps

const definition = {
  name: 'RepairSelectionTotal',
  group: 'app-repair',
  title: 'Selection total | Repair of machinery',
  preset: ['sum'],
} as const

export function RepairSelectionTotalView(props: RepairSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
