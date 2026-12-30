import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Merchandise gallery. Override the default label and options through props. */
export type ProductGalleryProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProductGallery',
  group: 'shop',
  title: 'Merchandise gallery',
  preset: ['gallery', 'Set', ['lamp', 'sofa', 'bed']],
} as const

export function ProductGalleryView(props: ProductGalleryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
