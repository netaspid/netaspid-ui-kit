import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Stand temperature. Override the default label and options through props. */
export type ThermalMapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ThermalMap',
  group: 'infrastructure',
  title: 'Stand temperature',
  preset: ['matrix', 'Sensors', ['temperature']],
} as const

export function ThermalMapView(props: ThermalMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
