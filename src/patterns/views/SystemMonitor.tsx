import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Resource monitor. Override the default label and options through props. */
export type SystemMonitorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SystemMonitor',
  group: 'os',
  title: 'Resource monitor',
  preset: ['sheet', 'Loading', ['CPU', 'RAM', 'GPU']],
} as const

export function SystemMonitorView(props: SystemMonitorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
