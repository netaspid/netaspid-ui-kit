import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Service centre. Override the default label and options through props. */
export type ServiceDeskProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ServiceDesk',
  group: 'templates',
  title: 'Service centre',
  preset: ['sheet', 'Appeals', ['Incoming', 'At work', 'Resolved']],
} as const

export function ServiceDeskView(props: ServiceDeskProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
