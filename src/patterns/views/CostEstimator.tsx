import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cost assessment. Override the default label and options through props. */
export type CostEstimatorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CostEstimator',
  group: 'patterns',
  title: 'Cost assessment',
  preset: ['unit', 'Shift price', ['8500', '₽']],
} as const

export function CostEstimatorView(props: CostEstimatorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
