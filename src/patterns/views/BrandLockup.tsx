import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Product mark. Override the default label and options through props. */
export type BrandLockupProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BrandLockup',
  group: 'web',
  title: 'Product mark',
  preset: ['glyph', 'Contour', ['layers', 'bolt']],
} as const

export function BrandLockupView(props: BrandLockupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
