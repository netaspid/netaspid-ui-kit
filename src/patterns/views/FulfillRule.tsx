import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillRuleProps = CompositionProps

const definition = {
  name: 'FulfillRule',
  group: 'app-fulfill',
  title: 'Selection rule | Warehouse and equipment',
  preset: ['filter'],
} as const

export function FulfillRuleView(props: FulfillRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
