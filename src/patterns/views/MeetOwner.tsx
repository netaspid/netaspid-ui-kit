import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Negotiating. Supply a profile with three objects and three stages. */
export type MeetOwnerProps = CompositionProps

const definition = {
  name: 'MeetOwner',
  group: 'app-meet',
  title: 'Assignee selection | Negotiating',
  preset: ['assign'],
} as const

export function MeetOwnerView(props: MeetOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
