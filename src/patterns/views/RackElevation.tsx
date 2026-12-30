import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Stack pattern. Override the default label and options through props. */
export type RackElevationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RackElevation',
  group: 'infrastructure',
  title: 'Stack pattern',
  preset: ['rack', 'Stand A8', ['server', 'server', 'network', 'ups']],
} as const

export function RackElevationView(props: RackElevationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
