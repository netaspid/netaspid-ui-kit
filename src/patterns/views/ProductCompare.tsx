import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Differences in options. Override the default label and options through props. */
export type ProductCompareProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProductCompare',
  group: 'shop',
  title: 'Differences in options',
  preset: ['diff', 'Power', ['12 Tue', '18 Tue']],
} as const

export function ProductCompareView(props: ProductCompareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
