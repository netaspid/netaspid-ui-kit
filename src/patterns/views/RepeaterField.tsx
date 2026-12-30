import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Repeatable fields. Override the default label through props. */
export type RepeaterFieldProps = ControlProps & LabelProps

const definition = {
  name: 'RepeaterField',
  group: 'forms',
  title: 'Repeatable fields',
  preset: ['repeat'],
} as const

export function RepeaterFieldView(props: RepeaterFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
