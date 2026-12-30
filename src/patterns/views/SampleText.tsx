import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Saturation of the text. Override the default label and options through props. */
export type SampleTextProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SampleText',
  group: 'basic',
  title: 'Saturation of the text',
  preset: ['sample', 'Design | 042', ['400', '700']],
} as const

export function SampleTextView(props: SampleTextProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
