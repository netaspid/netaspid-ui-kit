import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Alignment. Override the default label and options through props. */
export type AlignmentGroupProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AlignmentGroup',
  group: 'basic',
  title: 'Alignment',
  preset: ['tool', 'Axis', ['left', 'grid', 'right']],
} as const

export function AlignmentGroupView(props: AlignmentGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
