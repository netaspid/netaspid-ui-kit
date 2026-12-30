import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Workload. Override the default label and options through props. */
export type WorkloadGaugeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WorkloadGauge',
  group: 'patterns',
  title: 'Workload',
  preset: ['ring', 'Team', ['74', '%']],
} as const

export function WorkloadGaugeView(props: WorkloadGaugeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
