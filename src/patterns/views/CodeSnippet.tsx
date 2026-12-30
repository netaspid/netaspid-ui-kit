import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Copying the code. Override the default label through props. */
export type CodeSnippetProps = ControlProps & LabelProps

const definition = {
  name: 'CodeSnippet',
  group: 'web',
  title: 'Copying the code',
  preset: ['copy', 'ui.open()', []],
} as const

export function CodeSnippetView(props: CodeSnippetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
