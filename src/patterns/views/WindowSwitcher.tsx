import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice of window. Override the default label and options through props. */
export type WindowSwitcherProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WindowSwitcher',
  group: 'os',
  title: 'Choice of window',
  preset: ['gallery', 'Windows', ['terminal', 'browser', 'folder']],
} as const

export function WindowSwitcherView(props: WindowSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
