import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Transfer handle. Override the default label and options through props. */
export type DragHandleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DragHandle',
  group: 'basic',
  title: 'Transfer handle',
  preset: ['reorder', 'Layers', ['Signatures', 'Labels', 'Basis']],
} as const

export function DragHandleView(props: DragHandleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
