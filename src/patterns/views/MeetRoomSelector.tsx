import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Negotiating. Supply a profile with three objects and three stages. */
export type MeetRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'MeetRoomSelector',
  group: 'app-meet',
  title: 'Premises | Negotiating',
  preset: ['special4'],
} as const

export function MeetRoomSelectorView(props: MeetRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
