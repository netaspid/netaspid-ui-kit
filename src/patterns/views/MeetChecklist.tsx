import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Negotiating. Supply a profile with three objects and three stages. */
export type MeetChecklistProps = CompositionProps

const definition = {
  name: 'MeetChecklist',
  group: 'app-meet',
  title: 'Completeness check | Negotiating',
  preset: ['quality'],
} as const

export function MeetChecklistView(props: MeetChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
