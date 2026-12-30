import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Addition to the basket. Override the default label and options through props. */
export type AddToBasketProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AddToBasket',
  group: 'shop',
  title: 'Addition to the basket',
  preset: ['qty', 'In the basket', ['cart']],
} as const

export function AddToBasketView(props: AddToBasketProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
