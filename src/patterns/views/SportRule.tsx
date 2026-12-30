import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Sports clubs. Supply a profile with three objects and three stages. */
export type SportRuleProps = CompositionProps

const definition = {
  name: 'SportRule',
  group: 'app-sport',
  title: 'Selection rule | Sports clubs',
  preset: ['filter'],
} as const

export function SportRuleView(props: SportRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
