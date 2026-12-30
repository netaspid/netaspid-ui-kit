import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Screen-keyboard. Override the default label through props. */
export type PinPadProps = ControlProps & LabelProps

const definition = {
  name: 'PinPad',
  group: 'forms',
  title: 'Screen-keyboard',
  preset: ['keypad', 'Access code', []],
} as const

export function PinPadView(props: PinPadProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
