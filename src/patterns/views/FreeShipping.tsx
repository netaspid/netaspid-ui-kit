import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Until free delivery. Override the default label and options through props. */
export type FreeShippingProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FreeShipping',
  group: 'shop',
  title: 'Until free delivery',
  preset: ['range', 'Thread', ['75', '%']],
} as const

export function FreeShippingView(props: FreeShippingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
