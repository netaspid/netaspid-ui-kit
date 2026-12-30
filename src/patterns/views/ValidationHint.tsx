import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Symbols counter. Override the default label through props. */
export type ValidationHintProps = ControlProps & LabelProps

const definition = {
  name: 'ValidationHint',
  group: 'forms',
  title: 'Symbols counter',
  preset: ['validate', 'Signed', []],
} as const

export function ValidationHintView(props: ValidationHintProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
