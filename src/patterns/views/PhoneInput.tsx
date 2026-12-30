import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Phone number. Override the default label through props. */
export type PhoneInputProps = ControlProps & LabelProps

const definition = {
  name: 'PhoneInput',
  group: 'forms',
  title: 'Phone number',
  preset: ['phone', 'Contact', []],
} as const

export function PhoneInputView(props: PhoneInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
