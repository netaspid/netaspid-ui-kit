import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Lock screen. Override the default label through props. */
export type LockScreenProps = ControlProps & LabelProps

const definition = {
  name: 'LockScreen',
  group: 'os',
  title: 'Lock screen',
  preset: ['keypad', 'Time code', []],
} as const

export function LockScreenView(props: LockScreenProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
