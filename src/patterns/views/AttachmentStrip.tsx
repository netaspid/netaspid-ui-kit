import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Investments. Override the default label and options through props. */
export type AttachmentStripProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AttachmentStrip',
  group: 'patterns',
  title: 'Investments',
  preset: ['gallery', 'Files', ['article', 'image', 'receipt']],
} as const

export function AttachmentStripView(props: AttachmentStripProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
