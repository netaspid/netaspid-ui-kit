import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Path and root catalogue. Override the default label and options through props. */
export type PathInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PathInput',
  group: 'forms',
  title: 'Path and root catalogue',
  preset: ['address', 'Pathway', ['Home', 'Projects', 'Downloads']],
} as const

export function PathInputView(props: PathInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
