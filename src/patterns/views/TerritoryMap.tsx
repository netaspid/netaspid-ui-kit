import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Sales zones. Override the default label and options through props. */
export type TerritoryMapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TerritoryMap',
  group: 'crm',
  title: 'Sales zones',
  preset: ['map', 'Region', ['Centre', 'North', 'East']],
} as const

export function TerritoryMapView(props: TerritoryMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
