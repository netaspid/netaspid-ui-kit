import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Confirmation code. Override the default label through props. */
export type OtpInputProps = ControlProps & LabelProps

const definition = {
  name: 'OtpInput',
  group: 'forms',
  title: 'Confirmation code',
  preset: ['otp', 'Code from the letter', []],
} as const

export function OtpInputView(props: OtpInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
