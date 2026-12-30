import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Negotiating. Supply a profile with three objects and three stages. */
export type MeetThresholdProps = CompositionProps

const definition = {
  name: 'MeetThreshold',
  group: 'app-meet',
  title: 'Threshold check | Negotiating',
  preset: ['limit'],
} as const

export function MeetThresholdView(props: MeetThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
