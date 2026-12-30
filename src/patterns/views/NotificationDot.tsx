import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Indicator of new. Override the default label and options through props. */
export type NotificationDotProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NotificationDot',
  group: 'basic',
  title: 'Indicator of new',
  preset: ['dot', 'Communications', ['chat']],
} as const

export function NotificationDotView(props: NotificationDotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
