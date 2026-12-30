import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Fan speed. Override the default label and options through props. */
export type FanSpeedProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FanSpeed',
  group: 'infrastructure',
  title: 'Fan speed',
  preset: ['dial', 'Cooling', ['62', '%']],
} as const

export function FanSpeedView(props: FanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
