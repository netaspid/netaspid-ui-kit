import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Reason for refusal. Override the default label and options through props. */
export type DealLossReasonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DealLossReason',
  group: 'crm',
  title: 'Reason for refusal',
  preset: ['select', 'Closure', ['Budget', 'Deadline', 'Changed plans']],
} as const

export function DealLossReasonView(props: DealLossReasonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
