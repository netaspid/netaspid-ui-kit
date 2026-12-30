import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Ready intervals. Override the default label and options through props. */
export type RangePresetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RangePreset',
  group: 'forms',
  title: 'Ready intervals',
  preset: ['picker', 'Period', ['Today', '7 days', '30 days', 'Year']],
} as const

export function RangePresetView(props: RangePresetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
