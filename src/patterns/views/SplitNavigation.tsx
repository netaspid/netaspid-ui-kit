import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Two-level navigation. Override the default label and options through props. */
export type SplitNavigationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SplitNavigation',
  group: 'navigation',
  title: 'Two-level navigation',
  preset: ['nav', 'Project', ['Files', 'Meetings', 'Challenges']],
} as const

export function SplitNavigationView(props: SplitNavigationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
