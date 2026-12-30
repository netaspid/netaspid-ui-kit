import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Participants in the incident. Override the default label and options through props. */
export type IncidentBridgeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IncidentBridge',
  group: 'monitoring',
  title: 'Participants in the incident',
  preset: ['team', 'On the line', ['Shift A', 'Shift B', 'Engineers']],
} as const

export function IncidentBridgeView(props: IncidentBridgeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
