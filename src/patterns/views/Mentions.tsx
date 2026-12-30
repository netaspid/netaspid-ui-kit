import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Mention. Override the default label and options through props. */
export type MentionsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'Mentions',
  group: 'forms',
  title: 'Mention',
  preset: ['mention', 'Commentary', ['Anna', 'Ilya', 'Mira']],
} as const

export function MentionsView(props: MentionsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
