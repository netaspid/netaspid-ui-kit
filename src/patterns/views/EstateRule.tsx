import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Real estate. Supply a profile with three objects and three stages. */
export type EstateRuleProps = CompositionProps

const definition = {
  name: 'EstateRule',
  group: 'app-estate',
  title: 'Selection rule | Real estate',
  preset: ['filter'],
} as const

export function EstateRuleView(props: EstateRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
