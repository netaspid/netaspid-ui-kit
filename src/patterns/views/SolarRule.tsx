import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Solar power. Supply a profile with three objects and three stages. */
export type SolarRuleProps = CompositionProps

const definition = {
  name: 'SolarRule',
  group: 'app-solar',
  title: 'Selection rule | Solar power',
  preset: ['filter'],
} as const

export function SolarRuleView(props: SolarRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
