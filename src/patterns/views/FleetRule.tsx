import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Fleet management. Supply a profile with three objects and three stages. */
export type FleetRuleProps = CompositionProps

const definition = {
  name: 'FleetRule',
  group: 'app-fleet',
  title: 'Selection rule | Fleet management',
  preset: ['filter'],
} as const

export function FleetRuleView(props: FleetRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
