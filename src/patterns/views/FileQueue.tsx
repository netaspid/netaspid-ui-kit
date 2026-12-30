import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Loading queue. Override the default label and options through props. */
export type FileQueueProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FileQueue',
  group: 'forms',
  title: 'Loading queue',
  preset: ['queue', 'Investments', ['Estimates.xlsx', 'Plan.pdf', 'Brief.md']],
} as const

export function FileQueueView(props: FileQueueProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
