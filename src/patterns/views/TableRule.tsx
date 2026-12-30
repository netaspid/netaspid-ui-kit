import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Restaurant. Supply a profile with three objects and three stages. */
export type TableRuleProps = CompositionProps

const definition = {
  name: 'TableRule',
  group: 'app-table',
  title: 'Selection rule | Restaurant',
  preset: ['filter'],
} as const

export function TableRuleView(props: TableRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
