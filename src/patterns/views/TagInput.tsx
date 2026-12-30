import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Labeling. Override the default label and options through props. */
export type TagInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TagInput',
  group: 'forms',
  title: 'Labeling',
  preset: ['tags', 'Specialization', ['UX', 'UI', 'Analytics']],
} as const

export function TagInputView(props: TagInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
