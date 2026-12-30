import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Connecting the device. Override the default label and options through props. */
export type DevicePairProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DevicePair',
  group: 'home',
  title: 'Connecting the device',
  preset: ['wizard', 'Lamp', ['Search', 'Connection', 'Done']],
} as const

export function DevicePairView(props: DevicePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
