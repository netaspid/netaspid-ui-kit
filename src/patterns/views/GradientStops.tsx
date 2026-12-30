import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Color dots. Override the default label and options through props. */
export type GradientStopsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'GradientStops',
  group: 'basic',
  title: 'Color dots',
  preset: ['gradient', 'Combination', ['Indigo', 'Lyme', 'Copper']],
} as const

export function GradientStopsView(props: GradientStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
