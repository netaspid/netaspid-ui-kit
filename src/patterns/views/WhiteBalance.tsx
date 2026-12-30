import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Warmth of light. Override the default label and options through props. */
export type WhiteBalanceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WhiteBalance',
  group: 'home',
  title: 'Warmth of light',
  preset: ['range', 'Lamp', ['45', '%']],
} as const

export function WhiteBalanceView(props: WhiteBalanceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
