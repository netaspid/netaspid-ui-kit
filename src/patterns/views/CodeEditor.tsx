import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Markup editor. Override the default label through props. */
export type CodeEditorProps = ControlProps & LabelProps

const definition = {
  name: 'CodeEditor',
  group: 'advanced',
  title: 'Markup editor',
  preset: ['markdown', '**New** pattern', []],
} as const

export function CodeEditorView(props: CodeEditorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
