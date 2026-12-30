import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Grants. Supply a profile with three objects and three stages. */
export type GrantRuleProps = CompositionProps

const definition = {
  name: 'GrantRule',
  group: 'app-grant',
  title: 'Selection rule | Grants',
  preset: ['filter'],
} as const

export function GrantRuleView(props: GrantRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
