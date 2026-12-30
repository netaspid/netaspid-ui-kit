import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Line of path. Override the default label and options through props. */
export type PathBarProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PathBar',
  group: 'navigation',
  title: 'Line of path',
  preset: ['crumb', 'Projects', ['Home', 'Materials', 'Mobile']],
} as const

export function PathBarView(props: PathBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
