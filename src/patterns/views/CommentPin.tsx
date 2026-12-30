import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** A note on canvas. Override the default label and options through props. */
export type CommentPinProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CommentPin',
  group: 'advanced',
  title: 'A note on canvas',
  preset: ['mention', 'Discussion', ['Ilya', 'Irina', 'Lev']],
} as const

export function CommentPinView(props: CommentPinProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
