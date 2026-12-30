import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Accent editor. Override the default label through props. */
export type TokenEditorProps = ControlProps & LabelProps

const definition = {
  name: 'TokenEditor',
  group: 'advanced',
  title: 'Accent editor',
  preset: ['colors', 'Color of the subject', []],
} as const

export function TokenEditorView(props: TokenEditorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
