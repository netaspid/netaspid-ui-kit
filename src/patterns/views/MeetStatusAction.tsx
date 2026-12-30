import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Negotiating. Supply a profile with three objects and three stages. */
export type MeetStatusActionProps = CompositionProps

const definition = {
  name: 'MeetStatusAction',
  group: 'app-meet',
  title: 'Status action | Negotiating',
  preset: ['action'],
} as const

export function MeetStatusActionView(props: MeetStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
