import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Composite sign. Override the default label and options through props. */
export type IconStackProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'IconStack',
  group: 'basic',
  title: 'Composite sign',
  preset: ['glyph', 'Document agreed', ['article', 'check']],
} as const

export function IconStackView(props: IconStackProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
