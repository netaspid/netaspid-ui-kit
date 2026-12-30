import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Designer of rights. Override the default label and options through props. */
export type RoleDesignerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RoleDesigner',
  group: 'advanced',
  title: 'Designer of rights',
  preset: ['tri', 'Manager', ['Read', 'Change', 'Publish']],
} as const

export function RoleDesignerView(props: RoleDesignerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
