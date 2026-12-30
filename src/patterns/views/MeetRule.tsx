import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Negotiating. Supply a profile with three objects and three stages. */
export type MeetRuleProps = CompositionProps

const definition = {
  name: 'MeetRule',
  group: 'app-meet',
  title: 'Selection rule | Negotiating',
  preset: ['filter'],
} as const

export function MeetRuleView(props: MeetRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
