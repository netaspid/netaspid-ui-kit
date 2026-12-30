import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Support. Supply a profile with three objects and three stages. */
export type SupportRuleProps = CompositionProps

const definition = {
  name: 'SupportRule',
  group: 'app-support',
  title: 'Selection rule | Support',
  preset: ['filter'],
} as const

export function SupportRuleView(props: SupportRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
