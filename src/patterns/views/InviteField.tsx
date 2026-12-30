import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Request for an invitation. Override the default label through props. */
export type InviteFieldProps = ControlProps & LabelProps

const definition = {
  name: 'InviteField',
  group: 'landing',
  title: 'Request for an invitation',
  preset: ['email', 'Get access', []],
} as const

export function InviteFieldView(props: InviteFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
