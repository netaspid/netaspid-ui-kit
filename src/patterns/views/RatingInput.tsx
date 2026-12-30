import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Estimation by stars. Override the default label through props. */
export type RatingInputProps = ControlProps & LabelProps

const definition = {
  name: 'RatingInput',
  group: 'forms',
  title: 'Estimation by stars',
  preset: ['rate', 'Impression', []],
} as const

export function RatingInputView(props: RatingInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
