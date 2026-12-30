import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Power reserve. Override the default label and options through props. */
export type PowerRedundancyProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PowerRedundancy',
  group: 'infrastructure',
  title: 'Power reserve',
  preset: ['compare', 'Distribution', ['Entering A', 'Entering B']],
} as const

export function PowerRedundancyView(props: PowerRedundancyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
