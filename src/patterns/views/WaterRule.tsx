import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Water supply. Supply a profile with three objects and three stages. */
export type WaterRuleProps = CompositionProps

const definition = {
  name: 'WaterRule',
  group: 'app-water',
  title: 'Selection rule | Water supply',
  preset: ['filter'],
} as const

export function WaterRuleView(props: WaterRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
