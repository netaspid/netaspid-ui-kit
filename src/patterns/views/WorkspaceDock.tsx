import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Application dock. Override the default label and options through props. */
export type WorkspaceDockProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WorkspaceDock',
  group: 'os',
  title: 'Application dock',
  preset: ['dock', 'Chosen', ['folder', 'terminal', 'globe', 'settings']],
} as const

export function WorkspaceDockView(props: WorkspaceDockProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
