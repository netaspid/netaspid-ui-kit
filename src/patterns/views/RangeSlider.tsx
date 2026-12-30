import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Two limiters. Override the default label and options through props. */
export type RangeSliderProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RangeSlider',
  group: 'forms',
  title: 'Two limiters',
  preset: ['dual', 'Cost', ['20', '72']],
} as const

export function RangeSliderView(props: RangeSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
