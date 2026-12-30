import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Fragments of the request. Override the default label and options through props. */
export type QueryEditorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'QueryEditor',
  group: 'advanced',
  title: 'Fragments of the request',
  preset: ['tokens', 'Selection', ['region = EU', 'avg > 12', 'limit 10']],
} as const

export function QueryEditorView(props: QueryEditorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
