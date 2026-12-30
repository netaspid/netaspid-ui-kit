import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Summary of errors. Override the default label and options through props. */
export type ErrorSummaryProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ErrorSummary',
  group: 'feedback',
  title: 'Summary of errors',
  preset: ['errors', 'Overruled 2 lineage', ['Name required', 'ID required']],
} as const

export function ErrorSummaryView(props: ErrorSummaryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
