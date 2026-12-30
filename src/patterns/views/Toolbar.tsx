import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Toolbar. Override the default label and options through props. */
export type ToolbarProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Toolbar',
  group: 'basic',
  title: 'Toolbar',
  preset: ['tool', 'Object', ['edit', 'copy', 'lock', 'trash']],
} as const

export function ToolbarView(props: ToolbarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
