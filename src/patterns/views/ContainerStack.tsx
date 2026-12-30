import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Consumption of containers. Override the default label and options through props. */
export type ContainerStackProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ContainerStack',
  group: 'infrastructure',
  title: 'Consumption of containers',
  preset: ['stacks', 'CPU', ['API', 'Index', 'Queue']],
} as const

export function ContainerStackView(props: ContainerStackProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
