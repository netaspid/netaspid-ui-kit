import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Quick transition. Override the default label and options through props. */
export type JumpListProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'JumpList',
  group: 'navigation',
  title: 'Quick transition',
  preset: ['search', 'Facilities', ['Calendar', 'Schedule', 'Places']],
} as const

export function JumpListView(props: JumpListProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
