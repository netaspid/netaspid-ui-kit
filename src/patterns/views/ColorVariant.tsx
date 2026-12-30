import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Colour of goods. Override the default label through props. */
export type ColorVariantProps = ControlProps & LabelProps

const definition = {
  name: 'ColorVariant',
  group: 'shop',
  title: 'Colour of goods',
  preset: ['colors', 'Coverage', []],
} as const

export function ColorVariantView(props: ColorVariantProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
