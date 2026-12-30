import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Development of software. Supply a profile with three objects and three stages. */
export type DevRuleProps = CompositionProps

const definition = {
  name: 'DevRule',
  group: 'app-dev',
  title: 'Selection rule | Development of software',
  preset: ['filter'],
} as const

export function DevRuleView(props: DevRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
