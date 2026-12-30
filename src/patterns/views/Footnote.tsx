import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Footnote. Override the default label and options through props. */
export type FootnoteProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Footnote',
  group: 'web',
  title: 'Footnote',
  preset: ['stepHint', 'See also. typography', ['book']],
} as const

export function FootnoteView(props: FootnoteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
