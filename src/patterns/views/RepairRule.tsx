import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairRuleProps = CompositionProps

const definition = {
  name: 'RepairRule',
  group: 'app-repair',
  title: 'Selection rule | Repair of machinery',
  preset: ['filter'],
} as const

export function RepairRuleView(props: RepairRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
