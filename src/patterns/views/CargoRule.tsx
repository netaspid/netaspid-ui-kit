import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Transportation. Supply a profile with three objects and three stages. */
export type CargoRuleProps = CompositionProps

const definition = {
  name: 'CargoRule',
  group: 'app-cargo',
  title: 'Selection rule | Transportation',
  preset: ['filter'],
} as const

export function CargoRuleView(props: CargoRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
