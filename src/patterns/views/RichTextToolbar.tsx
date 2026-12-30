import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Formatting text. Override the default label and options through props. */
export type RichTextToolbarProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RichTextToolbar',
  group: 'forms',
  title: 'Formatting text',
  preset: ['format', 'New note', ['Bold-faced', 'Italic', 'Emphasized']],
} as const

export function RichTextToolbarView(props: RichTextToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
