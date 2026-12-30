import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Position marker. Override the default label and options through props. */
export type StepMarkerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StepMarker',
  group: 'basic',
  title: 'Position marker',
  preset: ['history', 'Phase', ['A', 'B', 'C']],
} as const

export function StepMarkerView(props: StepMarkerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
