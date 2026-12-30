import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Relocations. Supply a profile with three objects and three stages. */
export type MoveRuleProps = CompositionProps

const definition = {
  name: 'MoveRule',
  group: 'app-move',
  title: 'Selection rule | Relocations',
  preset: ['filter'],
} as const

export function MoveRuleView(props: MoveRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
