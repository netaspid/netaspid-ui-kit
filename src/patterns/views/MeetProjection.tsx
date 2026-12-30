import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Negotiating. Supply a profile with three objects and three stages. */
export type MeetProjectionProps = CompositionProps

const definition = {
  name: 'MeetProjection',
  group: 'app-meet',
  title: 'Period forecast | Negotiating',
  preset: ['forecast'],
} as const

export function MeetProjectionView(props: MeetProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
