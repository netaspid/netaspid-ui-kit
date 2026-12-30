import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Negotiating. Supply a profile with three objects and three stages. */
export type MeetSignalProps = CompositionProps

const definition = {
  name: 'MeetSignal',
  group: 'app-meet',
  title: 'Analytics dashboard | Negotiating',
  preset: ['trend'],
} as const

export function MeetSignalView(props: MeetSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
