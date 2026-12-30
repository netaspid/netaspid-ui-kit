import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Salons and services. Supply a profile with three objects and three stages. */
export type SalonRuleProps = CompositionProps

const definition = {
  name: 'SalonRule',
  group: 'app-salon',
  title: 'Selection rule | Salons and services',
  preset: ['filter'],
} as const

export function SalonRuleView(props: SalonRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
