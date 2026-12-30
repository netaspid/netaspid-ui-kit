import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Password filling scale. Override the default label through props. */
export type PasswordMeterProps = ControlProps & LabelProps

const definition = {
  name: 'PasswordMeter',
  group: 'forms',
  title: 'Password filling scale',
  preset: ['strength', 'Password reliability', []],
} as const

export function PasswordMeterView(props: PasswordMeterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
