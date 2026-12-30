import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Resource projection. Override the default label and options through props. */
export type CapacityTrendProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CapacityTrend',
  group: 'monitoring',
  title: 'Resource projection',
  preset: ['sheet', 'Playground', ['CPU', 'Memory', 'Disc']],
} as const

export function CapacityTrendView(props: CapacityTrendProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
