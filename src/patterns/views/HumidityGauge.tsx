import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Humidity. Override the default label and options through props. */
export type HumidityGaugeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HumidityGauge',
  group: 'home',
  title: 'Humidity',
  preset: ['ring', 'Cabinet', ['48', '%']],
} as const

export function HumidityGaugeView(props: HumidityGaugeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
