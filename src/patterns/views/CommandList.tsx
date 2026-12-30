import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** List of teams. Override the default label and options through props. */
export type CommandListProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CommandList',
  group: 'navigation',
  title: 'List of teams',
  preset: ['search', 'Palitra', ['Create', 'Rename', 'Close', 'Export']],
} as const

export function CommandListView(props: CommandListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
