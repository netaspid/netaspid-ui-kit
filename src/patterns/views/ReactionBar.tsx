import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Reactions. Override the default label and options through props. */
export type ReactionBarProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReactionBar',
  group: 'patterns',
  title: 'Reactions',
  preset: ['multi', 'Answer', ['Za', 'Discuss', 'Later']],
} as const

export function ReactionBarView(props: ReactionBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
