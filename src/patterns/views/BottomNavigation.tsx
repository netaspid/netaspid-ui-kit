import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Lower navigation. Override the default label and options through props. */
export type BottomNavigationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BottomNavigation',
  group: 'navigation',
  title: 'Lower navigation',
  preset: ['dock', 'Working area', ['home', 'search', 'heart', 'user']],
} as const

export function BottomNavigationView(props: BottomNavigationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
