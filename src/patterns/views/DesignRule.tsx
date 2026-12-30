import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Designing. Supply a profile with three objects and three stages. */
export type DesignRuleProps = CompositionProps

const definition = {
  name: 'DesignRule',
  group: 'app-design',
  title: 'Selection rule | Designing',
  preset: ['filter'],
} as const

export function DesignRuleView(props: DesignRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
