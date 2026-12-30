import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Negotiating. Supply a profile with three objects and three stages. */
export type MeetPairProps = CompositionProps

const definition = {
  name: 'MeetPair',
  group: 'app-meet',
  title: 'Record comparison | Negotiating',
  preset: ['compare'],
} as const

export function MeetPairView(props: MeetPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
