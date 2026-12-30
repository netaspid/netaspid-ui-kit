import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Displacement UTC. Override the default label and options through props. */
export type TimezoneOffsetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TimezoneOffset',
  group: 'forms',
  title: 'Displacement UTC',
  preset: ['unit', 'Difference', ['3', 'h']],
} as const

export function TimezoneOffsetView(props: TimezoneOffsetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
