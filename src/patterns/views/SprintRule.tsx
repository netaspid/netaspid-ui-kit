import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Team resources. Supply a profile with three objects and three stages. */
export type SprintRuleProps = CompositionProps

const definition = {
  name: 'SprintRule',
  group: 'app-sprint',
  title: 'Selection rule | Team resources',
  preset: ['filter'],
} as const

export function SprintRuleView(props: SprintRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
