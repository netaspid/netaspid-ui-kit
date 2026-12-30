import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Parts of date. Override the default label and options through props. */
export type DateSegmentsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DateSegments',
  group: 'forms',
  title: 'Parts of date',
  preset: ['picker', 'A month', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']],
} as const

export function DateSegmentsView(props: DateSegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
