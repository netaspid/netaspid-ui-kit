import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice cards. Override the default label and options through props. */
export type ChoiceCardsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ChoiceCards',
  group: 'forms',
  title: 'Choice cards',
  preset: ['choice', 'Visibility', ['Team', 'All', 'Just me']],
} as const

export function ChoiceCardsView(props: ChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
