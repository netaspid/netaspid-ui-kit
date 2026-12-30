import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Negotiating. Supply a profile with three objects and three stages. */
export type MeetValueFieldProps = CompositionProps

const definition = {
  name: 'MeetValueField',
  group: 'app-meet',
  title: 'Baseline deviation | Negotiating',
  preset: ['unit'],
} as const

export function MeetValueFieldView(props: MeetValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
