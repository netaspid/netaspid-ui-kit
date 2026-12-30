import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroRuleProps = CompositionProps

const definition = {
  name: 'AgroRule',
  group: 'app-agro',
  title: 'Selection rule | Greenhouses',
  preset: ['filter'],
} as const

export function AgroRuleView(props: AgroRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
