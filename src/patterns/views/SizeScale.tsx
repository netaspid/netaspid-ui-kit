import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Height scale. Override the default label and options through props. */
export type SizeScaleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SizeScale',
  group: 'basic',
  title: 'Height scale',
  preset: ['scale', 'Action', ['20', '24', '32', '40', '48', '56', '64']],
} as const

export function SizeScaleView(props: SizeScaleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
