import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Time of contact. Override the default label and options through props. */
export type FollowUpProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FollowUp',
  group: 'crm',
  title: 'Time of contact',
  preset: ['picker', 'Call', ['9:30', '11:00', '15:30', '17:00']],
} as const

export function FollowUpView(props: FollowUpProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
