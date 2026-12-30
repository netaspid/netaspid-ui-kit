import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Line thickness. Override the default label and options through props. */
export type StrokeScaleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StrokeScale',
  group: 'basic',
  title: 'Line thickness',
  preset: ['stroke', 'Stroke', ['1', '2', '3', '4']],
} as const

export function StrokeScaleView(props: StrokeScaleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
