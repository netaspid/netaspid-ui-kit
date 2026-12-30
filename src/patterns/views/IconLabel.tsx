import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Signature with a sign. Override the default label and options through props. */
export type IconLabelProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IconLabel',
  group: 'basic',
  title: 'Signature with a sign',
  preset: ['tile', 'Open the workspace', ['workspaces']],
} as const

export function IconLabelView(props: IconLabelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
