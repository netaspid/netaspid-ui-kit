import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Text button. Override the default label through props. */
export type TextButtonProps = ControlProps & LabelProps

const definition = {
  name: 'TextButton',
  group: 'basic',
  title: 'Text button',
  preset: ['text', 'Restore', []],
} as const

export function TextButtonView(props: TextButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
