import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** View switcher. Override the default label and options through props. */
export type ViewSwitcherProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ViewSwitcher',
  group: 'navigation',
  title: 'View switcher',
  preset: ['views', 'Materials', ['Table', 'Grid', 'List']],
} as const

export function ViewSwitcherView(props: ViewSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
