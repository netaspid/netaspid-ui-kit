import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Log filter. Override the default label and options through props. */
export type LogFilterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LogFilter',
  group: 'monitoring',
  title: 'Log filter',
  preset: ['tokens', 'Flow', ['ERROR', 'web-2', 'prod']],
} as const

export function LogFilterView(props: LogFilterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
