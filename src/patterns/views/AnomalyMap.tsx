import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Anomalies. Override the default label and options through props. */
export type AnomalyMapProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AnomalyMap',
  group: 'monitoring',
  title: 'Anomalies',
  preset: ['matrix', 'Services', ['activity']],
} as const

export function AnomalyMapView(props: AnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
