import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Reference tree. Override the default label and options through props. */
export type DocumentationTreeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DocumentationTree',
  group: 'web',
  title: 'Reference tree',
  preset: ['hierarchy', 'Instruction', ['Start', 'Installation', 'Settings', 'Modules']],
} as const

export function DocumentationTreeView(props: DocumentationTreeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
