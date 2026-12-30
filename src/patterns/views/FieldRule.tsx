import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / On-site service. Supply a profile with three objects and three stages. */
export type FieldRuleProps = CompositionProps

const definition = {
  name: 'FieldRule',
  group: 'app-field',
  title: 'Selection rule | On-site service',
  preset: ['filter'],
} as const

export function FieldRuleView(props: FieldRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
