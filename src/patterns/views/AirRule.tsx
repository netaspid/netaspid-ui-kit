import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Air quality. Supply a profile with three objects and three stages. */
export type AirRuleProps = CompositionProps

const definition = {
  name: 'AirRule',
  group: 'app-air',
  title: 'Selection rule | Air quality',
  preset: ['filter'],
} as const

export function AirRuleView(props: AirRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
