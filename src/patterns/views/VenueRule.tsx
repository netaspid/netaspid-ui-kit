import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueRuleProps = CompositionProps

const definition = {
  name: 'VenueRule',
  group: 'app-venue',
  title: 'Selection rule | Tickets and events',
  preset: ['filter'],
} as const

export function VenueRuleView(props: VenueRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
