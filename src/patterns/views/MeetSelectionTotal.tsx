import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Negotiating. Supply a profile with three objects and three stages. */
export type MeetSelectionTotalProps = CompositionProps

const definition = {
  name: 'MeetSelectionTotal',
  group: 'app-meet',
  title: 'Selection total | Negotiating',
  preset: ['sum'],
} as const

export function MeetSelectionTotalView(props: MeetSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
