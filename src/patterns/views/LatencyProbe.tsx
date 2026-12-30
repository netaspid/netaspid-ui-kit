import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Delayed sample. Override the default label and options through props. */
export type LatencyProbeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LatencyProbe',
  group: 'infrastructure',
  title: 'Delayed sample',
  preset: ['scan', 'Delay', ['14', 'ms']],
} as const

export function LatencyProbeView(props: LatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
