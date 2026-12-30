import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairRelationProps = CompositionProps

const definition = {
  name: 'RepairRelation',
  group: 'app-repair',
  title: 'Related item | Repair of machinery',
  preset: ['relation'],
} as const

export function RepairRelationView(props: RepairRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
