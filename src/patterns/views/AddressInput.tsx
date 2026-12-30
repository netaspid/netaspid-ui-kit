import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Composite address. Override the default label and options through props. */
export type AddressInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AddressInput',
  group: 'forms',
  title: 'Composite address',
  preset: ['address', 'Delivery', ['Lipetsk', 'Moscow', 'Kazan']],
} as const

export function AddressInputView(props: AddressInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
