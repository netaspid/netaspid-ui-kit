import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Autoservice. Supply a profile with three objects and three stages. */
export type GarageRuleProps = CompositionProps

const definition = {
  name: 'GarageRule',
  group: 'app-garage',
  title: 'Selection rule | Autoservice',
  preset: ['filter'],
} as const

export function GarageRuleView(props: GarageRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
