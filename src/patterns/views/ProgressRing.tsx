import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Ring progress. Override the default label and options through props. */
export type ProgressRingProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProgressRing',
  group: 'feedback',
  title: 'Ring progress',
  preset: ['ring', 'Index', ['73', '%']],
} as const

export function ProgressRingView(props: ProgressRingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
