import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Preview of markings. Override the default label through props. */
export type MarkdownPreviewProps = ControlProps & LabelProps

const definition = {
  name: 'MarkdownPreview',
  group: 'forms',
  title: 'Preview of markings',
  preset: ['markdown', '**Heading** text', []],
} as const

export function MarkdownPreviewView(props: MarkdownPreviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
