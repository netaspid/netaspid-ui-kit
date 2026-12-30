import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Teaching clue. Override the default label and options through props. */
export type CoachmarkProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Coachmark',
  group: 'feedback',
  title: 'Teaching clue',
  preset: ['stepHint', 'Save the view', ['bookmark']],
} as const

export function CoachmarkView(props: CoachmarkProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
