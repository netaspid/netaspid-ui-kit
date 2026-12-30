import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Procurement. Supply a profile with three objects and three stages. */
export type SupplyRuleProps = CompositionProps

const definition = {
  name: 'SupplyRule',
  group: 'app-supply',
  title: 'Selection rule | Procurement',
  preset: ['filter'],
} as const

export function SupplyRuleView(props: SupplyRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
