import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Criticism. Override the default label and options through props. */
export type IncidentSeverityProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IncidentSeverity',
  group: 'monitoring',
  title: 'Criticism',
  preset: ['choice', 'Priority', ['P1', 'P2', 'P3', 'P4']],
} as const

export function IncidentSeverityView(props: IncidentSeverityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
