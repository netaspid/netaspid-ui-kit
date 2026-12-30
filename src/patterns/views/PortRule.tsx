import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortRuleProps = CompositionProps

const definition = {
  name: 'PortRule',
  group: 'app-port',
  title: 'Selection rule | Maritime logistics',
  preset: ['filter'],
} as const

export function PortRuleView(props: PortRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
