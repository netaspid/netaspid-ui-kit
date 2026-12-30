import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Buffer history. Override the default label and options through props. */
export type ClipboardHistoryProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ClipboardHistory',
  group: 'os',
  title: 'Buffer history',
  preset: ['feed', 'Buffer', ['Heading', 'Code', 'Paragraph', 'Link', 'Address']],
} as const

export function ClipboardHistoryView(props: ClipboardHistoryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
