import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Negotiating. Supply a profile with three objects and three stages. */
export type MeetStageMapProps = CompositionProps

const definition = {
  name: 'MeetStageMap',
  group: 'app-meet',
  title: 'Transition matrix | Negotiating',
  preset: ['matrix'],
} as const

export function MeetStageMapView(props: MeetStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
