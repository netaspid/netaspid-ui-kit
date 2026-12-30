import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Setting up displays. Override the default label and options through props. */
export type DisplayLayoutProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DisplayLayout',
  group: 'os',
  title: 'Setting up displays',
  preset: ['map', 'Main monitor', ['01', '02', '03']],
} as const

export function DisplayLayoutView(props: DisplayLayoutProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
