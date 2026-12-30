import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Negotiating. Supply a profile with three objects and three stages. */
export type MeetChangesProps = CompositionProps

const definition = {
  name: 'MeetChanges',
  group: 'app-meet',
  title: 'Change preview | Negotiating',
  preset: ['audit'],
} as const

export function MeetChangesView(props: MeetChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
