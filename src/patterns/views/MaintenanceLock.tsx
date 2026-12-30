import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Mode of service. Override the default label and options through props. */
export type MaintenanceLockProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MaintenanceLock',
  group: 'infrastructure',
  title: 'Mode of service',
  preset: ['confirm', 'Go to the service', ['maintenance']],
} as const

export function MaintenanceLockView(props: MaintenanceLockProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
