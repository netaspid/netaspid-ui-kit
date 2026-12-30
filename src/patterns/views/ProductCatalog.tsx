import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Shop catalogue. Override the default label and options through props. */
export type ProductCatalogProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProductCatalog',
  group: 'templates',
  title: 'Shop catalogue',
  preset: ['gallery', 'Design of the house', ['lamp', 'sofa', 'bed']],
} as const

export function ProductCatalogView(props: ProductCatalogProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
