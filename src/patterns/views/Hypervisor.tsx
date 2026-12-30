import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Virtual machines. Override the default label and options through props. */
export type HypervisorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Hypervisor',
  group: 'infrastructure',
  title: 'Virtual machines',
  preset: ['rack', 'Host', ['virtual', 'virtual', 'virtual']],
} as const

export function HypervisorView(props: HypervisorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
