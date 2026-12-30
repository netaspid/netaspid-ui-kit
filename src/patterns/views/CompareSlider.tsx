import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Limit of comparison. Override the default label and options through props. */
export type CompareSliderProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CompareSlider',
  group: 'patterns',
  title: 'Limit of comparison',
  preset: ['dual', 'Area', ['25', '68']],
} as const

export function CompareSliderView(props: CompareSliderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
