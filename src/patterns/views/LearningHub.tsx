import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Training. Override the default label and options through props. */
export type LearningHubProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LearningHub',
  group: 'templates',
  title: 'Training',
  preset: ['sheet', 'My courses', ['Engineering', 'Design', 'Management']],
} as const

export function LearningHubView(props: LearningHubProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
