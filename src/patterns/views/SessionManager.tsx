import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Active sessions. Override the default label and options through props. */
export type SessionManagerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SessionManager',
  group: 'advanced',
  title: 'Active sessions',
  preset: ['tasks', 'Clients', ['Laptop', 'Tablet', 'Telephone']],
} as const

export function SessionManagerView(props: SessionManagerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
