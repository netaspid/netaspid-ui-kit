import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Hint in the line. Override the default label and options through props. */
export type InlineAlertProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'InlineAlert',
  group: 'feedback',
  title: 'Hint in the line',
  preset: ['banner', 'You need to pick a date', ['warning']],
} as const

export function InlineAlertView(props: InlineAlertProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
