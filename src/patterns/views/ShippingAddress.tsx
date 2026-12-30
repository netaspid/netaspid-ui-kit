import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Address of receipt. Override the default label and options through props. */
export type ShippingAddressProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ShippingAddress',
  group: 'shop',
  title: 'Address of receipt',
  preset: ['address', 'Delivery', ['Lipetsk', 'Moscow', 'Tula']],
} as const

export function ShippingAddressView(props: ShippingAddressProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
