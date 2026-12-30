import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Customer segments. Override the default label and options through props. */
export type ClientSegmentProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ClientSegment',
  group: 'crm',
  title: 'Customer segments',
  preset: ['multi', 'Portfolio', ['VIP', 'B2B', 'Partner']],
} as const

export function ClientSegmentView(props: ClientSegmentProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
