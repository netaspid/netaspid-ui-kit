import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Negotiating. Supply a profile with three objects and three stages. */
export type MeetLookupProps = CompositionProps

const definition = {
  name: 'MeetLookup',
  group: 'app-meet',
  title: 'Item lookup | Negotiating',
  preset: ['finder'],
} as const

export function MeetLookupView(props: MeetLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
