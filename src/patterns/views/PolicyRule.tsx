import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Insurance. Supply a profile with three objects and three stages. */
export type PolicyRuleProps = CompositionProps

const definition = {
  name: 'PolicyRule',
  group: 'app-policy',
  title: 'Selection rule | Insurance',
  preset: ['filter'],
} as const

export function PolicyRuleView(props: PolicyRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
