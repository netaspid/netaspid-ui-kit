import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Status of regions. Override the default label and options through props. */
export type RegionStatusProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RegionStatus',
  group: 'monitoring',
  title: 'Status of regions',
  preset: ['map', 'Points', ['Moscow', 'Samara', 'Omsk']],
} as const

export function RegionStatusView(props: RegionStatusProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
