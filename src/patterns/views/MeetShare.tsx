import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Negotiating. Supply a profile with three objects and three stages. */
export type MeetShareProps = CompositionProps

const definition = {
  name: 'MeetShare',
  group: 'app-meet',
  title: 'Metric breakdown | Negotiating',
  preset: ['split'],
} as const

export function MeetShareView(props: MeetShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
