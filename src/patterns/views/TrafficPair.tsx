import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Incoming and Outgoing Traffic. Override the default label and options through props. */
export type TrafficPairProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TrafficPair',
  group: 'infrastructure',
  title: 'Incoming and Outgoing Traffic',
  preset: ['compare', 'Network', ['Entrance', 'Exit']],
} as const

export function TrafficPairView(props: TrafficPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
