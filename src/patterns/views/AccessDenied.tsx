import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Access denied. Override the default label and options through props. */
export type AccessDeniedProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AccessDenied',
  group: 'feedback',
  title: 'Access denied',
  preset: ['denied', 'Finance section', ['lock']],
} as const

export function AccessDeniedView(props: AccessDeniedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
