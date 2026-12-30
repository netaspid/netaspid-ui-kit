import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Protected action. Override the default label and options through props. */
export type ConfirmButtonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ConfirmButton',
  group: 'basic',
  title: 'Protected action',
  preset: ['confirm', 'Delete publication', ['archive']],
} as const

export function ConfirmButtonView(props: ConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
