import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Remnant charge. Override the default label and options through props. */
export type BatteryRuntimeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BatteryRuntime',
  group: 'infrastructure',
  title: 'Remnant charge',
  preset: ['ring', 'UPS', ['77', '%']],
} as const

export function BatteryRuntimeView(props: BatteryRuntimeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
