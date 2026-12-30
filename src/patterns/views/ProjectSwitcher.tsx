import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Project switcher. Override the default label and options through props. */
export type ProjectSwitcherProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProjectSwitcher',
  group: 'navigation',
  title: 'Project switcher',
  preset: ['select', 'Team', ['Media', 'Platform', 'Sales']],
} as const

export function ProjectSwitcherView(props: ProjectSwitcherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
