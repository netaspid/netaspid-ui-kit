import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalRuleProps = CompositionProps

const definition = {
  name: 'RentalRule',
  group: 'app-rental',
  title: 'Selection rule | Rental of equipment',
  preset: ['filter'],
} as const

export function RentalRuleView(props: RentalRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
