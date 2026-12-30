import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Layer transparency. Override the default label and options through props. */
export type OpacityControlProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'OpacityControl',
  group: 'basic',
  title: 'Layer transparency',
  preset: ['opacity', 'Visibility', ['65', '%']],
} as const

export function OpacityControlView(props: OpacityControlProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
