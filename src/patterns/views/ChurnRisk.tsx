import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Risk of outflow. Override the default label and options through props. */
export type ChurnRiskProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ChurnRisk',
  group: 'crm',
  title: 'Risk of outflow',
  preset: ['scan', 'Assessment', ['32', '%']],
} as const

export function ChurnRiskView(props: ChurnRiskProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
