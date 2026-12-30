import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Telecom. Supply a profile with three objects and three stages. */
export type TowerRuleProps = CompositionProps

const definition = {
  name: 'TowerRule',
  group: 'app-tower',
  title: 'Selection rule | Telecom',
  preset: ['filter'],
} as const

export function TowerRuleView(props: TowerRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
