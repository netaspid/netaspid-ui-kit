import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** The flow of events. Override the default label and options through props. */
export type LogTailProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LogTail',
  group: 'advanced',
  title: 'The flow of events',
  preset: ['feed', 'Operations', ['Assembly', 'Review', 'Launch', 'Synchronization', 'Done']],
} as const

export function LogTailView(props: LogTailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
