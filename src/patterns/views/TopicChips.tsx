import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Topics of publications. Override the default label and options through props. */
export type TopicChipsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TopicChips',
  group: 'web',
  title: 'Topics of publications',
  preset: ['multi', 'Tape', ['Science', 'Cities', 'Design']],
} as const

export function TopicChipsView(props: TopicChipsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
