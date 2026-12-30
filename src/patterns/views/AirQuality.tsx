import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Air quality. Override the default label and options through props. */
export type AirQualityProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AirQuality',
  group: 'home',
  title: 'Air quality',
  preset: ['scan', 'CO₂', ['512', 'ppm']],
} as const

export function AirQualityView(props: AirQualityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
