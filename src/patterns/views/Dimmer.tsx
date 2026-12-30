import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Brightness of the lamp. Override the default label and options through props. */
export type DimmerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Dimmer',
  group: 'home',
  title: 'Brightness of the lamp',
  preset: ['dial', 'Torsher', ['72', '%']],
} as const

export function DimmerView(props: DimmerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
