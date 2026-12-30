import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Network address. Override the default label through props. */
export type IpAddressInputProps = ControlProps & LabelProps

const definition = {
  name: 'IpAddressInput',
  group: 'forms',
  title: 'Network address',
  preset: ['ip', 'IPv4-address', []],
} as const

export function IpAddressInputView(props: IpAddressInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
