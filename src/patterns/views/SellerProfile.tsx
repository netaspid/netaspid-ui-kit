import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Shop representative. Override the default label and options through props. */
export type SellerProfileProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SellerProfile',
  group: 'shop',
  title: 'Shop representative',
  preset: ['person', 'Support', ['Wadim Lee', 'Mira Snowy']],
} as const

export function SellerProfileView(props: SellerProfileProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
