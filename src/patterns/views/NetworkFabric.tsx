import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Network factory. Override the default label and options through props. */
export type NetworkFabricProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NetworkFabric',
  group: 'infrastructure',
  title: 'Network factory',
  preset: ['net', 'Segment', ['network']],
} as const

export function NetworkFabricView(props: NetworkFabricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
