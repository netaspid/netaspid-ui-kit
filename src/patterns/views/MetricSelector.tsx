import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choosing a metric. Override the default label and options through props. */
export type MetricSelectorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MetricSelector',
  group: 'monitoring',
  title: 'Choosing a metric',
  preset: ['select', 'Request', ['Delay', 'Traffic', 'Mistakes']],
} as const

export function MetricSelectorView(props: MetricSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
