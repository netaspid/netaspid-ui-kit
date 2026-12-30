import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Narrow menu. Override the default label and options through props. */
export type NavigationRailProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NavigationRail',
  group: 'navigation',
  title: 'Narrow menu',
  preset: ['rail', 'Sections', ['home', 'folder', 'users', 'settings']],
} as const

export function NavigationRailView(props: NavigationRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
