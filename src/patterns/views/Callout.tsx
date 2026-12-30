import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Explanation highlighted. Override the default label and options through props. */
export type CalloutProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Callout',
  group: 'feedback',
  title: 'Explanation highlighted',
  preset: ['banner', 'New version available', ['info']],
} as const

export function CalloutView(props: CalloutProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
