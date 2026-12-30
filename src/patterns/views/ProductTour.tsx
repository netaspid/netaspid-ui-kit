import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Service tour. Override the default label and options through props. */
export type ProductTourProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProductTour',
  group: 'landing',
  title: 'Service tour',
  preset: ['wizard', 'Start', ['Find out', 'Set up', 'Open']],
} as const

export function ProductTourView(props: ProductTourProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
