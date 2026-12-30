import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / The railway. Supply a profile with three objects and three stages. */
export type RailRuleProps = CompositionProps

const definition = {
  name: 'RailRule',
  group: 'app-rail',
  title: 'Selection rule | The railway',
  preset: ['filter'],
} as const

export function RailRuleView(props: RailRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
