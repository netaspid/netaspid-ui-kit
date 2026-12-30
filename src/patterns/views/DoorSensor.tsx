import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Door sensor. Override the default label and options through props. */
export type DoorSensorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DoorSensor',
  group: 'home',
  title: 'Door sensor',
  preset: ['presence', 'Warehouse', ['Closed', 'Open']],
} as const

export function DoorSensorView(props: DoorSensorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
