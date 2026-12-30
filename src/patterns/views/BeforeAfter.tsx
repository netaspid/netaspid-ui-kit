import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Comparison of boundaries. Override the default label and options through props. */
export type BeforeAfterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BeforeAfter',
  group: 'landing',
  title: 'Comparison of boundaries',
  preset: ['dual', 'Focus', ['20', '80']],
} as const

export function BeforeAfterView(props: BeforeAfterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
