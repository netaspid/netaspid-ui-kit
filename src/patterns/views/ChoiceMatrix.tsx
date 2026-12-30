import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cell coordinates. Override the default label and options through props. */
export type ChoiceMatrixProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ChoiceMatrix',
  group: 'forms',
  title: 'Cell coordinates',
  preset: ['matrix', 'Zone', ['grid']],
} as const

export function ChoiceMatrixView(props: ChoiceMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
