import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Price filter. Override the default label and options through props. */
export type FacetPriceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FacetPrice',
  group: 'shop',
  title: 'Price filter',
  preset: ['dual', 'Budget', ['15', '85']],
} as const

export function FacetPriceView(props: FacetPriceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
