import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Size availability. Override the default label and options through props. */
export type SizeGridProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SizeGrid',
  group: 'shop',
  title: 'Size availability',
  preset: ['picker', 'Size', ['XS', 'S', 'M', 'L', 'XL']],
} as const

export function SizeGridView(props: SizeGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
