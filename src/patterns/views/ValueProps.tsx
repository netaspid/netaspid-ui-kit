import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Advantages. Override the default label and options through props. */
export type ValuePropsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ValueProps',
  group: 'landing',
  title: 'Advantages',
  preset: ['gallery', 'Platform', ['clock', 'shield', 'flow']],
} as const

export function ValuePropsView(props: ValuePropsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
