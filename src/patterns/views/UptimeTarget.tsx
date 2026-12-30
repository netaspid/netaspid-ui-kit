import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Accessibility objective. Override the default label and options through props. */
export type UptimeTargetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UptimeTarget',
  group: 'monitoring',
  title: 'Accessibility objective',
  preset: ['range', 'Service', ['99', '%']],
} as const

export function UptimeTargetView(props: UptimeTargetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
