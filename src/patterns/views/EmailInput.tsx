import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Postal address. Override the default label through props. */
export type EmailInputProps = ControlProps & LabelProps

const definition = {
  name: 'EmailInput',
  group: 'forms',
  title: 'Postal address',
  preset: ['email', 'Recipient', []],
} as const

export function EmailInputView(props: EmailInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
