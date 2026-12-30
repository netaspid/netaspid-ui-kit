import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Corner shape. Override the default label and options through props. */
export type ShapeSampleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ShapeSample',
  group: 'basic',
  title: 'Corner shape',
  preset: ['shape', 'Card', ['4', '12', '24']],
} as const

export function ShapeSampleView(props: ShapeSampleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
