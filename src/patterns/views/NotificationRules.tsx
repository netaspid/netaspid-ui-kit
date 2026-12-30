import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Notification rules. Override the default label and options through props. */
export type NotificationRulesProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NotificationRules',
  group: 'patterns',
  title: 'Notification rules',
  preset: ['tri', 'Channels', ['Mail', 'Push', 'Browser']],
} as const

export function NotificationRulesView(props: NotificationRulesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
