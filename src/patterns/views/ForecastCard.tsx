import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Sales forecast. Override the default label and options through props. */
export type ForecastCardProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ForecastCard',
  group: 'crm',
  title: 'Sales forecast',
  preset: ['sheet', 'Deals', ['Probably', 'Plan', 'Fact']],
} as const

export function ForecastCardView(props: ForecastCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
