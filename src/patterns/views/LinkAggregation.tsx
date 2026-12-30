import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Line aggregation. Override the default label and options through props. */
export type LinkAggregationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LinkAggregation',
  group: 'infrastructure',
  title: 'Line aggregation',
  preset: ['compare', 'Canal', ['Line A', 'Line B']],
} as const

export function LinkAggregationView(props: LinkAggregationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
