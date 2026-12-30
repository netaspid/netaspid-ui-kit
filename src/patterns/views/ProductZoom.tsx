import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Area of increase. Override the default label and options through props. */
export type ProductZoomProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProductZoom',
  group: 'shop',
  title: 'Area of increase',
  preset: ['aspect', 'Fragment', ['1∶1', '3∶2', '4∶3']],
} as const

export function ProductZoomView(props: ProductZoomProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
