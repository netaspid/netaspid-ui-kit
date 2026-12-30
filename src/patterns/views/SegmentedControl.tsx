import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Segments of selection. Override the default label and options through props. */
export type SegmentedControlProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SegmentedControl',
  group: 'basic',
  title: 'Segments of selection',
  preset: ['seg', 'Period', ['Day', 'Week', 'A month']],
} as const

export function SegmentedControlView(props: SegmentedControlProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
